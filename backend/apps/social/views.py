from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.shortcuts import get_object_or_404
from .models import Comment, Like, Bookmark
from apps.posts.models import Post
from .serializers import CommentSerializer, LikeSerializer, BookmarkSerializer
from apps.posts.views import IsAuthorOrReadOnly

class CommentViewSet(viewsets.ModelViewSet):
    """
    API endpoint for viewing and creating comments.
    """
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsAuthorOrReadOnly]

    def get_queryset(self):
        queryset = Comment.objects.select_related('author', 'post').prefetch_related('replies')
        
        # Only return top-level comments by default
        queryset = queryset.filter(parent__isnull=True)
        
        post_id = self.request.query_params.get('post', None)
        if post_id is not None:
            queryset = queryset.filter(post_id=post_id)
            
        return queryset

    def perform_create(self, serializer):
        post_id = self.request.data.get('post')
        parent_id = self.request.data.get('parent')
        
        post = get_object_or_404(Post, id=post_id)
        parent = None
        
        if parent_id:
            parent = get_object_or_404(Comment, id=parent_id)
            
        serializer.save(author=self.request.user, post=post, parent=parent)


class LikeViewSet(viewsets.ModelViewSet):
    """
    API endpoint for liking a post.
    """
    serializer_class = LikeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Like.objects.filter(user=self.request.user)

    def create(self, request, *args, **kwargs):
        post_id = request.data.get('post')
        post = get_object_or_404(Post, id=post_id)
        
        like, created = Like.objects.get_or_create(user=request.user, post=post)
        
        if not created:
            # If already liked, unlike it
            like.delete()
            return Response({'status': 'unliked'}, status=status.HTTP_200_OK)
            
        serializer = self.get_serializer(like)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class BookmarkViewSet(viewsets.ModelViewSet):
    """
    API endpoint for bookmarking a post.
    """
    serializer_class = BookmarkSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Bookmark.objects.filter(user=self.request.user).select_related('post')

    def create(self, request, *args, **kwargs):
        post_id = request.data.get('post')
        post = get_object_or_404(Post, id=post_id)
        
        bookmark, created = Bookmark.objects.get_or_create(user=request.user, post=post)
        
        if not created:
            # If already bookmarked, remove bookmark
            bookmark.delete()
            return Response({'status': 'bookmark_removed'}, status=status.HTTP_200_OK)
            
        serializer = self.get_serializer(bookmark)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
