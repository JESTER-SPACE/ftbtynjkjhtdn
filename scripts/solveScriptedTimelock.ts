export interface TimelockChallenge {
  base: string;
  expires_at: number;
  iterations: number;
  mac: string;
  modulus: string;
  token: string;
}

export interface TimelockSolution {
  mac: string;
  solution: string;
  token: string;
}

const MAX_TIMELOCK_ITERATIONS = 3_100_000;
const CHUNK_ITERATION_LIMIT = 512;
const TIME_SLICE_MS = 4;
const HEX_LOWERCASE_REGEX = /^[0-9a-f]+$/;

function parseHexBigInt(hex: string): bigint {
  if (!HEX_LOWERCASE_REGEX.test(hex)) {
    throw new Error("Invalid timelock integer");
  }
  return BigInt(`0x${hex}`);
}

function yieldToEventLoop(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

async function squareModChunked(
  base: bigint,
  modulus: bigint,
  remainingIterations: number,
): Promise<bigint> {
  const deadline = performance.now() + TIME_SLICE_MS;
  let current = base;
  let left = remainingIterations;
  let steps = 0;

  do {
    current = (current * current) % modulus;
    left -= 1;
    steps += 1;
  } while (left > 0 && steps < CHUNK_ITERATION_LIMIT && performance.now() < deadline);

  if (left === 0) {
    return current;
  }

  await yieldToEventLoop();
  return squareModChunked(current, modulus, left);
}

export async function solveScriptedTimelockPuzzle(
  baseHex: string,
  modulusHex: string,
  iterations: number,
): Promise<string> {
  if (!Number.isInteger(iterations) || iterations < 1 || iterations > MAX_TIMELOCK_ITERATIONS) {
    throw new Error("Invalid timelock iteration count");
  }

  const modulus = parseHexBigInt(modulusHex);
  const base = parseHexBigInt(baseHex);

  if (modulus % 2n === 0n || base >= modulus) {
    throw new Error("Invalid timelock challenge");
  }

  const result = await squareModChunked(base, modulus, iterations);
  return result.toString(16);
}

export async function solveScriptedTimelock(
  challenge: TimelockChallenge,
  nowSeconds: number = Math.floor(Date.now() / 1000),
): Promise<TimelockSolution> {
  const { base, expires_at, iterations, mac, modulus, token } = challenge ?? {};

  if (
    base == null ||
    expires_at == null ||
    iterations == null ||
    mac == null ||
    modulus == null ||
    token == null
  ) {
    throw new Error("Incomplete timelock challenge");
  }

  if (expires_at <= nowSeconds) {
    throw new Error("Expired timelock challenge");
  }

  const solution = await solveScriptedTimelockPuzzle(base, modulus, iterations);
  return { mac, solution, token };
}