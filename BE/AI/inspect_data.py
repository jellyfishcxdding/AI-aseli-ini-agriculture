
import pandas as pd

# Load dataset
df = pd.read_csv("ai/data/Crop_recommendation.csv")

print("===== DATASET INFO =====")
print("Jumlah baris dan kolom:", df.shape)

print("\n===== NAMA KOLOM =====")
print(df.columns.tolist())

print("\n===== 5 DATA PERTAMA =====")
print(df.head())

print("\n===== TIPE DATA =====")
print(df.dtypes)

print("\n===== MISSING VALUES =====")
print(df.isnull().sum())

print("\n===== DUPLICATE DATA =====")
print(df.duplicated().sum())

print("\n===== STATISTIK DATA =====")
print(df.describe())

print("\n===== JUMLAH SETIAP JENIS TANAMAN =====")
print(df["label"].value_counts())
