from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.generics import ListAPIView
from .serializer import ResumeSerializer, JobDescriptionSerializer, ResumeAnalysisSerializer
from .models import Resume, JobDescription, ResumeAnalysis
from .analyzer import process_resume

class AnalyzeResumeAPI(APIView):
    def post(self, request):
        try:
            data = request.data.copy()
            job_description = data.pop('job_description', None)
            job_title = data.pop('job_title', '')

            if not job_description:
                return Response({
                    'status': False,
                    'message': 'job_description text is required',
                    'data': {}
                })
            if isinstance(job_description, (list, tuple)) and len(job_description) > 0:
                job_description = job_description[0]
            if not isinstance(job_description, str) or not job_description.strip():
                return Response({
                    'status': False,
                    'message': 'job_description must be a non-empty string',
                    'data': {}
                })

            if not job_title or (isinstance(job_title, str) and not job_title.strip()):
                job_title = 'Software Engineer'

            serializer = ResumeSerializer(data={'resume': data.get('resume')})
            if not serializer.is_valid():
                return Response({
                    'status': False,
                    'message': 'errors',
                    'data': serializer.errors
                })

            resume_instance = serializer.save()

            job_desc_instance = JobDescription.objects.create(
                job_title=job_title,
                job_description=job_description
            )

            resume_path = resume_instance.resume.path
            result = process_resume(resume_path, job_description, job_title)

            if result is None:
                return Response({
                    'status': False,
                    'message': 'Analysis failed. Please try again.',
                    'data': {}
                })

            ResumeAnalysis.objects.create(
                resume=resume_instance,
                job_description=job_desc_instance,
                result=result
            )

            return Response({
                'status': True,
                'message': 'resume analyzed',
                'data': result
            })

        except Exception as e:
            return Response({
                'status': False,
                'message': str(e),
                'data': {}
            })

class ResumeAnalysisListAPI(ListAPIView):
    queryset = ResumeAnalysis.objects.all().order_by('-created_at')
    serializer_class = ResumeAnalysisSerializer