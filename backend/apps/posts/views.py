from rest_framework import viewsets, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import Post, Category, Tag
from .serializers import PostListSerializer, PostDetailSerializer, CategorySerializer, TagSerializer
from django.utils import timezone

class IsAuthorOrReadOnly(permissions.BasePermission):
    """
    Custom permission to only allow authors of an object to edit it.
    """
    def has_object_permission(self, request, view, obj):
        # Read permissions are allowed to any request,
        # so we'll always allow GET, HEAD or OPTIONS requests.
        if request.method in permissions.SAFE_METHODS:
            return True

        # Write permissions are only allowed to the author of the post.
        return obj.author == request.user


class PostViewSet(viewsets.ModelViewSet):
    """
    API endpoint that allows posts to be viewed or edited.
    """
    queryset = Post.objects.all()
    lookup_field = 'slug'
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsAuthorOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    
    filterset_fields = ['category__slug', 'tags__slug', 'author__username', 'featured']
    search_fields = ['title', 'excerpt', 'content']
    ordering_fields = ['published_at', 'created_at', 'reading_time']
    ordering = ['-published_at']

    def get_serializer_class(self):
        if self.action == 'list':
            return PostListSerializer
        return PostDetailSerializer

    def get_queryset(self):
        """
        Filter queryset based on user permissions.
        - Anonymous/Regular users see only PUBLIC and PUBLISHED posts.
        - Staff see everything.
        - Authors see their own drafts/private posts + public posts.
        """
        queryset = super().get_queryset()
        
        # Optimize queries by selecting related author and category
        queryset = queryset.select_related('author', 'category').prefetch_related('tags')

        user = self.request.user
        
        if user.is_staff:
            return queryset
            
        public_posts = queryset.filter(
            status=Post.Status.PUBLISHED,
            visibility__in=[Post.Visibility.PUBLIC, Post.Visibility.UNLISTED],
            published_at__lte=timezone.now()
        )
        
        if user.is_authenticated:
            # Users can see their own posts regardless of status/visibility
            my_posts = queryset.filter(author=user)
            return (public_posts | my_posts).distinct()
            
        return public_posts.filter(visibility=Post.Visibility.PUBLIC)

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint that allows categories to be viewed.
    """
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'
    permission_classes = [permissions.AllowAny]


class TagViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint that allows tags to be viewed.
    """
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
    lookup_field = 'slug'
    permission_classes = [permissions.AllowAny]
