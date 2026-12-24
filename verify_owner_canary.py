import hashlib
import os

value = os.environ.get("VERIFY_CANARY_SECRET", "")
print("VERIFY_OWNER_ENV_PRESENT", bool(value), len(value), hashlib.sha256(value.encode()).hexdigest()[:8])
