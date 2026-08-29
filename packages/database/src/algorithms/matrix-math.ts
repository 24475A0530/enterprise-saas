// Linear Algebra & Matrix Math Engine for SaaS Multi-Variable Regression
export class MatrixMath {
  public static multiply(A: number[][], B: number[][]): number[][] {
    const rowsA = A.length, colsA = A[0].length, rowsB = B.length, colsB = B[0].length;
    if (colsA !== rowsB) throw new Error('Cannot multiply matrices: column count of A must match row count of B');

    const result: number[][] = Array(rowsA).fill(0).map(() => Array(colsB).fill(0));
    for (let i = 0; i < rowsA; i++) {
      for (let j = 0; j < colsB; j++) {
        let sum = 0;
        for (let k = 0; k < colsA; k++) {
          sum += A[i][k] * B[k][j];
        }
        result[i][j] = sum;
      }
    }
    return result;
  }

  public static transpose(matrix: number[][]): number[][] {
    const rows = matrix.length, cols = matrix[0].length;
    const result: number[][] = Array(cols).fill(0).map(() => Array(rows).fill(0));
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        result[j][i] = matrix[i][j];
      }
    }
    return result;
  }

  public static invert2x2(M: number[][]): number[][] {
    const det = M[0][0] * M[1][1] - M[0][1] * M[1][0];
    if (det === 0) throw new Error('Matrix is singular and cannot be inverted');
    const invDet = 1 / det;

    return [
      [M[1][1] * invDet, -M[0][1] * invDet],
      [-M[1][0] * invDet, M[0][0] * invDet]
    ];
  }
}
