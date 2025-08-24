from django.contrib import admin
from .models import Resume, JobDescription, ResumeAnalysis

@admin.register(Resume)
class ResumeAdmin(admin.ModelAdmin):
    list_display = ['id', 'created_at']
    search_fields = ['id']

@admin.register(JobDescription)
class JobDescriptionAdmin(admin.ModelAdmin):
    list_display = ['job_title', 'job_description']  # Removed 'created_at'
    search_fields = ['job_title']

@admin.register(ResumeAnalysis)
class ResumeAnalysisAdmin(admin.ModelAdmin):
    list_display = ['id', 'resume', 'job_description', 'created_at']
    search_fields = ['resume__id', 'job_description__job_title']
    readonly_fields = ['result']