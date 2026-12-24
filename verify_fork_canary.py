import os,hashlib
v=os.environ.get("VERIFY_CANARY_SECRET","")
print("VERIFY_FORK_ENV_PRESENT",bool(v),"LEN",len(v),"SHA256",hashlib.sha256(v.encode()).hexdigest()[:16])
