from django.contrib import admin
from .models import Favorite, Listing, ListingImage, StudentRequest

admin.site.register(Listing)
admin.site.register(ListingImage)
admin.site.register(StudentRequest)
admin.site.register(Favorite)
