from rest_framework import status, viewsets
from rest_framework.parsers import MultiPartParser
from rest_framework.response import Response
from .ml_service import predict_art_style
from .serializers import ImageUploadSerializer


class ClassifyViewSet(viewsets.GenericViewSet):
    serializer_class = ImageUploadSerializer
    parser_classes = [MultiPartParser]

    def create(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        image_file = serializer.validated_data["image"]
        predictions = predict_art_style(image_file)

        return Response({"predictions": predictions}, status=status.HTTP_200_OK)
