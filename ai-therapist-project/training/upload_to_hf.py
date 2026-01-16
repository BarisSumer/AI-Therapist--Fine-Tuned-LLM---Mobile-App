from huggingface_hub import HfApi, create_repo, upload_folder

# 1️⃣ Token (daha önce terminalde login olduysan bu satıra gerek yok)
# login(token="hf_...")

# 2️⃣ Repo adı ve kullanıcı adı
repo_id = "" # hugging face repo adın modeli yüklediğin

# 3️⃣ Repo varsa hata vermez, yoksa oluşturur
create_repo(repo_id, repo_type="model", exist_ok=True)

# 4️⃣ Upload et (model klasörünün yolunu yaz)
upload_folder(
    folder_path="/Users/mahirbarissumer/Downloads/mistral_model/models--mistralai--Mistral-7B-Instruct-v0.1/snapshots/2dcff66eac0c01dc50e4c41eea959968232187fe", #burayı da zip ile indirdiğin modelin bu klasörünü önündeki indirdiğin yeri değiştirerek güncelle
    repo_id=repo_id,
    repo_type="model"
)
