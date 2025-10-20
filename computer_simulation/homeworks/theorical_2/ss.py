import pqcrypto.sign
from pqcrypto.sign import dilithium3

# 1️⃣ تولید کلید عمومی و خصوصی
public_key, private_key = dilithium3.generate_keypair()

# 2️⃣ پیام موردنظر برای امضا
message = "این یک پیام امن است که با امضای کوانتومی محافظت شده است."

# 3️⃣ امضای پیام با کلید خصوصی
signature = dilithium3.sign(message, private_key)

# 4️⃣ بررسی صحت امضا با کلید عمومی
try:
    verified_message = dilithium3.open(signature, public_key)
    print("✅ امضا معتبر است!")
    print("🔹 پیام دریافت شده:", verified_message.decode('utf-8'))
except:
    print("❌ امضا نامعتبر است!")