from scipy import stats
import numpy as np
import matplotlib.pyplot as plt

def beta_ar(size):
    c = 1.5
    accepted = []
    count = 0

    while len(accepted) < size:
        x = np.random.uniform(0, 1)
        u = np.random.uniform(0, 1)
        fx = 6 * x * (1 - x)
        gx = 1
        if u < fx / (c * gx):
            accepted.append(x)
        count += 1

    acceptance_rate = size / count
    print("Acceptance rate: "+str(acceptance_rate))
    return np.array(accepted)

data = beta_ar(5000)


# for draw plot used by gpt
stats.probplot(data, dist=stats.beta(2, 2), plot=plt)
plt.title("plot")
plt.xlabel("Theoretical")
plt.ylabel("Sample")
plt.grid(True)
plt.show()


