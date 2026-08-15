import os
import django
from django.utils import timezone

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from django.contrib.auth import get_user_model
from apps.posts.models import Post, Category, Tag

User = get_user_model()

def seed():
    print("Seeding database...")
    # Create superuser
    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser('admin', 'admin@example.com', 'adminpass')
        print("Superuser created: admin / adminpass")
    
    author = User.objects.get(username='admin')
    
    # Create Categories
    cat, _ = Category.objects.get_or_create(name="Engineering", slug="engineering")
    
    # Create Posts
    if not Post.objects.filter(slug='first-post').exists():
        post1 = Post.objects.create(
            title="Building Aureon",
            slug="first-post",
            author=author,
            category=cat,
            excerpt="An inside look at how we engineered the Aureon platform.",
            content="<p>This is the first post on the Aureon platform. We used Django and Next.js.</p>",
            status='PUBLISHED',
            visibility='PUBLIC',
            published_at=timezone.now()
        )
        print("Post 1 created.")

if __name__ == '__main__':
    seed()
