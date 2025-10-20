import numpy as np

t_vals = np.array([0, 60, 120, 180, 240, 300, 360, 420,480])
lambda_vals = np.array([1/15, 1/12, 1/7, 1/5, 1/8, 1/10, 1/15, 1/20, 1/20])
lambda_max = max(lambda_vals)
t = 0
while True:
    delta = np.random.exponential(scale=1/lambda_max)
    t += delta
    if t > 480:
        break
    lambda_t = np.interp(t, t_vals, lambda_vals)

    u = np.random.uniform(0, 1)
    if u <= lambda_t / lambda_max:
        print(f" اولین ورود در t = {t} ثانیه")
        break
