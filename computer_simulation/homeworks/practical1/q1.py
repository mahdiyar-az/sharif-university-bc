import numpy as np
import matplotlib.pyplot as plt

def generate_samples():
    n_samples = 100
    A = []
    B = []
    C = []
    A = np.random.normal(100, 20, 100) 
    B = np.random.choice([0, 1, 2, 3, 4], size=100) 
    C_values = [10, 20, 30, 40]
    C_probs = [0.10, 0.25, 0.50, 0.15]
    C = np.random.choice(C_values, size=100, p=C_probs) 
    return A, B, C

    
A, B, C = generate_samples()



D = (A - 25 * B) / (2 * C)
sum = 0


mean_D = np.mean(D)
variance_D = np.var(D)
std_dev_D = np.std(D)
print(mean_D)
print(variance_D)
print(std_dev_D)

plt.figure(figsize=(6, 6))
plt.hist(D, bins=100, edgecolor='black', alpha=0.7)
plt.title('Histogram of D')
plt.xlabel('Value of D')
plt.ylabel('Frequency')
plt.grid(True)
plt.show()

    
