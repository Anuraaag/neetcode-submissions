class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {

        // create colums and squares
        const columns = [];
        const squares = [];
        for (let i = 0; i < 9; i += 1) {
            for (let j = 0; j < 9; j += 1) {

                if (!columns[j]) {
                    columns[j] = [];
                }
                columns[j].push(board[i][j]);
                
                const index = this.getSquareIndex(i, j);
                if (!squares[index]) {
                    squares[index] = [];
                }
                squares[index].push(board[i][j]);                
            }            
        }

        // check duplicates in rows, columns and 3x3 squares
        for (let i = 0; i < 9; i += 1) {
            if (
                this.hasDuplicates(board[i]) ||
                this.hasDuplicates(columns[i]) ||
                this.hasDuplicates(squares[i])
            ) {
                return false;
            }
        }

        return true;
    }


    hasDuplicates(arr) {
        const checkarray = arr.filter(n => n !== '.');
        return checkarray.length !== [...new Set(checkarray)].length;
    }



    getSquareIndex(i, j) {
        if (i < 3 && j < 3) {
            return 0;
        }

        if (i < 3 && j > 2 && j < 6) {
            return 1;
        }

        if (i < 3 && j > 5) {
            return 2;
        }

        if (i > 2 && i < 6 && j < 3) {
            return 3;
        }

        if (i > 2 && i < 6 & j > 2 && j < 6) {
            return 4;
        }

        if (i > 2 && i < 6 && j > 5) {
            return 5;
        }


        if (i > 5 && j < 3) {
            return 6;
        }

        if (i > 5 && j > 2 && j < 6) {
            return 7;
        }

        if (i > 5 && j > 5) {
            return 8;
        }

    }
}
