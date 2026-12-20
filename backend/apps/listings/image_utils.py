import io
import uuid

from django.core.files.base import ContentFile
from PIL import Image, ImageOps, UnidentifiedImageError
from rest_framework.exceptions import ValidationError

MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB per image
MAX_IMAGE_DIMENSION = 2048
ALLOWED_IMAGE_FORMATS = {"JPEG", "PNG", "WEBP"}

# Defend against decompression bombs
Image.MAX_IMAGE_PIXELS = 25_000_000


def validate_and_sanitize_image(uploaded_file) -> ContentFile:
    """
    Production-grade image upload defense:
    1. Rejects files > 5 MB.
    2. Verifies true binary image structure via Pillow (blocks SVG, HTML, text, scripts, polyglots).
    3. Restricts format strictly to JPEG / PNG / WEBP.
    4. Re-encodes pixels into a fresh WebP buffer, stripping EXIF, GPS, comments, and trailing bytes.
    5. Assigns a random UUID filename (prevents path traversal and original filename injection).
    """
    if uploaded_file is None:
        raise ValidationError("Empty file upload.")

    size = getattr(uploaded_file, "size", None)
    if size is not None and size > MAX_IMAGE_SIZE_BYTES:
        raise ValidationError("Image file size exceeds the 5 MB limit.")

    try:
        uploaded_file.seek(0)
        raw_bytes = uploaded_file.read(MAX_IMAGE_SIZE_BYTES + 1)
    except Exception as exc:
        raise ValidationError("Could not read uploaded image.") from exc

    if not raw_bytes:
        raise ValidationError("Uploaded file is empty.")
    if len(raw_bytes) > MAX_IMAGE_SIZE_BYTES:
        raise ValidationError("Image file size exceeds the 5 MB limit.")

    # Step 1: Verify image integrity & format
    try:
        with Image.open(io.BytesIO(raw_bytes)) as img:
            detected_format = (img.format or "").upper()
            if detected_format not in ALLOWED_IMAGE_FORMATS:
                raise ValidationError(
                    "Unsupported image format. Only JPEG, PNG, and WEBP images are allowed."
                )
            img.verify()
    except ValidationError:
        raise
    except (UnidentifiedImageError, Image.DecompressionBombError, OSError, SyntaxError) as exc:
        raise ValidationError("Uploaded file is not a valid image.") from exc

    # Step 2: Re-open and re-encode pixels cleanly (strips EXIF / metadata / appended payloads)
    try:
        with Image.open(io.BytesIO(raw_bytes)) as img:
            img = ImageOps.exif_transpose(img)
            img.thumbnail((MAX_IMAGE_DIMENSION, MAX_IMAGE_DIMENSION))
            if img.mode not in ("RGB", "RGBA"):
                img = img.convert("RGB")

            out = io.BytesIO()
            img.save(out, format="WEBP", quality=85, method=4)
            clean_bytes = out.getvalue()
    except Exception as exc:
        raise ValidationError("Failed to process uploaded image.") from exc

    return ContentFile(clean_bytes, name=f"{uuid.uuid4().hex}.webp")
