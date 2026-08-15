from django.contrib import admin
from .models import Post, Category, Tag

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ('name',)

@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug')
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ('name',)

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'status', 'visibility', 'created_at', 'published_at', 'featured')
    list_filter = ('status', 'visibility', 'featured', 'category', 'created_at')
    search_fields = ('title', 'excerpt', 'content')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'created_at'
    autocomplete_fields = ['author', 'category', 'tags']
    
    fieldsets = (
        ('Article Content', {
            'fields': ('title', 'slug', 'excerpt', 'content', 'cover_image')
        }),
        ('Metadata', {
            'fields': ('author', 'category', 'tags', 'reading_time')
        }),
        ('Publishing', {
            'fields': ('status', 'visibility', 'featured', 'published_at')
        }),
    )
    
    readonly_fields = ('reading_time',)
