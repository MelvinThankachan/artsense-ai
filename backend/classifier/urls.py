from django.urls import path, include
from rest_framework.routers import DefaultRouter
# from .views import ClassifyViewSet

router = DefaultRouter()
# router.register(r'classify', ClassifyViewSet, basename='classify')

urlpatterns = [
    path('', include(router.urls)),
]
