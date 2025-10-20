# soale 2
import numpy as np
matrix = np.array([
    [0.6, 0.4, 0],
    [0.1, 0.6, 0.3],
    [0, 0.2, 0.8]
])

driver = np.array([1, 0, 0])
i = 0
while i<1000:
    driver = np.dot(driver, matrix)
    i=i+1

print("final : ",driver)