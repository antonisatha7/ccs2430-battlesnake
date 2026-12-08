const DIRECTIONS = [
  { direction: 'up', deltaX: 0, deltaY: 1 },
  { direction: 'down', deltaX: 0, deltaY: -1 },
  { direction: 'left', deltaX: -1, deltaY: 0 },
  { direction: 'right', deltaX: 1, deltaY: 0 },
];

function getNextPosition(head, moveOption) {
  return {
    x: head.x + moveOption.deltaX,
    y: head.y + moveOption.deltaY,
  };
}

function isOutOfBounds(position, board) {
  return (
    position.x < 0 ||
    position.x >= board.width ||
    position.y < 0 ||
    position.y >= board.height
  );
}

function isSamePosition(first, second) {
  return first.x === second.x && first.y === second.y;
}

function isTailStacked(body) {
  if (body.length < 2) {
    return false;
  }
  const tail = body[body.length - 1];
  const beforeTail = body[body.length - 2];
  return isSamePosition(tail, beforeTail);
}

function isOccupiedBySnake(position, board, you) {
  for (const snake of board.snakes) {
    const isOwnSnake = snake.id === you.id;
    const lastDangerIndex =
      isOwnSnake && !isTailStacked(snake.body)
        ? snake.body.length - 2
        : snake.body.length - 1;

    for (let index = 0; index <= lastDangerIndex; index += 1) {
      if (isSamePosition(position, snake.body[index])) {
        return true;
      }
    }
  }
  return false;
}

function isHeadToHeadDanger(position, board, you) {
  for (const opponent of board.snakes) {
    if (opponent.id === you.id || opponent.length < you.length) {
      continue;
    }

    for (const option of DIRECTIONS) {
      const opponentNextPosition = getNextPosition(opponent.head, option);
      if (isSamePosition(position, opponentNextPosition)) {
        return true;
      }
    }
  }
  return false;
}

function calculateManhattanDistance(first, second) {
  return Math.abs(first.x - second.x) + Math.abs(first.y - second.y);
}

function getClosestFoodDistance(position, foodList) {
  let minimumDistance = Number.POSITIVE_INFINITY;
  for (const foodItem of foodList) {
    const distance = calculateManhattanDistance(position, foodItem);
    if (distance < minimumDistance) {
      minimumDistance = distance;
    }
  }
  return minimumDistance;
}

function chooseBestMove(gameState) {
  const { board, you } = gameState;
  const validMoves = [];

  for (const option of DIRECTIONS) {
    const nextPosition = getNextPosition(you.head, option);
    if (
      !isOutOfBounds(nextPosition, board) &&
      !isOccupiedBySnake(nextPosition, board, you)
    ) {
      validMoves.push({
        direction: option.direction,
        position: nextPosition,
      });
    }
  }

  if (validMoves.length === 0) {
    return 'up';
  }

  const safeMoves = validMoves.filter(
    (candidate) => !isHeadToHeadDanger(candidate.position, board, you),
  );
  const candidateMoves = safeMoves.length > 0 ? safeMoves : validMoves;

  if (board.food.length === 0) {
    return candidateMoves[0].direction;
  }

  let bestMove = candidateMoves[0];
  let shortestDistance = getClosestFoodDistance(
    bestMove.position,
    board.food,
  );

  for (const candidate of candidateMoves) {
    const distance = getClosestFoodDistance(candidate.position, board.food);
    if (distance < shortestDistance) {
      shortestDistance = distance;
      bestMove = candidate;
    }
  }

  return bestMove.direction;
}

module.exports = {
  calculateManhattanDistance,
  chooseBestMove,
  getClosestFoodDistance,
  isHeadToHeadDanger,
  isOutOfBounds,
};