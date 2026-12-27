/* Règles des échecs : coups légaux et notation.
   Une position est { board, turn, castling, ep }. Les cases vont de 0 (a8) à 63 (h1), les pièces s'écrivent « wp », « bk »…
   Une promotion donne toujours une dame. */
const Chess = {
  start: {
    board: [...'rnbqkbnrpppppppp'].map(p => 'b' + p).concat(Array(32).fill(null), [...'pppppppprnbqkbnr'].map(p => 'w' + p)),
    turn: 'w', castling: 'KQkq', ep: -1,
  },
  name: i => 'abcdefgh'[i % 8] + (8 - (i >> 3)),
  other: side => side === 'w' ? 'b' : 'w',
  steps: {
    n: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]],
    b: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
    r: [[1, 0], [-1, 0], [0, 1], [0, -1]],
    get q() { return [...this.b, ...this.r]; },
    get k() { return this.q; },
  },

  // Cases atteintes par une pièce, pions exclus.
  reach(board, from, type) {
    const out = [];
    for (const [dx, dy] of this.steps[type]) {
      let x = from % 8 + dx, y = (from >> 3) + dy;
      while (x >= 0 && x < 8 && y >= 0 && y < 8) {
        out.push(y * 8 + x);
        if (board[y * 8 + x] || 'nk'.includes(type)) break;
        x += dx; y += dy;
      }
    }
    return out;
  },
  attacked(board, square, by) {
    for (const type of 'nbrqk') if (this.reach(board, square, type).some(i => board[i] === by + type)) return true;
    const y = (square >> 3) + (by === 'w' ? 1 : -1), x = square % 8;
    return y >= 0 && y < 8 && [x - 1, x + 1].some(f => f >= 0 && f < 8 && board[y * 8 + f] === by + 'p');
  },
  inCheck: (pos, side = pos.turn) => Chess.attacked(pos.board, pos.board.indexOf(side + 'k'), Chess.other(side)),

  // Coups légaux : [départ, arrivée].
  moves(pos) {
    const { board, turn, castling, ep } = pos, enemy = this.other(turn), out = [];
    board.forEach((piece, from) => {
      if (piece?.[0] !== turn) return;
      if (piece[1] !== 'p') {
        for (const to of this.reach(board, from, piece[1])) if (board[to]?.[0] !== turn) out.push([from, to]);
        return;
      }
      const dir = turn === 'w' ? -8 : 8;
      if (!board[from + dir]) {
        out.push([from, from + dir]);
        if (from >> 3 === (turn === 'w' ? 6 : 1) && !board[from + 2 * dir]) out.push([from, from + 2 * dir]);
      }
      for (const dx of [-1, 1]) {
        const to = from + dir + dx;
        if (from % 8 + dx >= 0 && from % 8 + dx < 8 && (board[to]?.[0] === enemy || to === ep)) out.push([from, to]);
      }
    });
    const king = turn === 'w' ? 60 : 4, free = (...squares) => squares.every(i => !board[i]);
    const safe = (...squares) => squares.every(i => !this.attacked(board, i, enemy));
    if (castling.includes(turn === 'w' ? 'K' : 'k') && free(king + 1, king + 2) && safe(king, king + 1)) out.push([king, king + 2]);
    if (castling.includes(turn === 'w' ? 'Q' : 'q') && free(king - 1, king - 2, king - 3) && safe(king, king - 1)) out.push([king, king - 2]);
    return out.filter(([from, to]) => !this.inCheck(this.play(pos, from, to), turn));
  },

  play({ board, turn, castling, ep }, from, to) {
    const next = [...board], piece = board[from], pawn = piece[1] === 'p';
    next[to] = pawn && (to < 8 || to > 55) ? turn + 'q' : piece;
    next[from] = null;
    if (pawn && to === ep) next[to + (turn === 'w' ? 8 : -8)] = null;
    if (piece[1] === 'k' && Math.abs(to - from) === 2) {
      const rook = to > from ? from + 3 : from - 4;
      next[(from + to) / 2] = next[rook];
      next[rook] = null;
    }
    const lost = { 0: 'q', 4: 'kq', 7: 'k', 56: 'Q', 60: 'KQ', 63: 'K' };
    const gone = (lost[from] || '') + (lost[to] || '');
    return {
      board: next, turn: this.other(turn),
      castling: [...castling].filter(c => !gone.includes(c)).join(''),
      ep: pawn && Math.abs(to - from) === 16 ? (from + to) / 2 : -1,
    };
  },

  // Notation anglaise d'un coup légal, par exemple « Nbd7 ».
  san(pos, from, to) {
    const type = pos.board[from][1], takes = pos.board[to] || (type === 'p' && to === pos.ep);
    const next = this.play(pos, from, to);
    let text;
    if (type === 'k' && Math.abs(to - from) === 2) text = to > from ? 'O-O' : 'O-O-O';
    else if (type === 'p') text = (takes ? this.name(from)[0] + 'x' : '') + this.name(to) + (to < 8 || to > 55 ? '=Q' : '');
    else {
      const twins = this.moves(pos).filter(([f, t]) => t === to && f !== from && pos.board[f] === pos.board[from]).map(([f]) => f);
      const [file, rank] = this.name(from);
      const origin = !twins.length ? '' : twins.every(f => f % 8 !== from % 8) ? file : twins.every(f => f >> 3 !== from >> 3) ? rank : file + rank;
      text = type.toUpperCase() + origin + (takes ? 'x' : '') + this.name(to);
    }
    return text + (this.inCheck(next) ? (this.moves(next).length ? '+' : '#') : '');
  },
  // Retrouve [départ, arrivée] à partir de la notation.
  find(pos, san) { return this.moves(pos).find(([from, to]) => this.san(pos, from, to) === san); },
};
