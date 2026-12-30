const microsecondsPerMillisecond = 1000n;

declare const timeoutIdentifierBrand: unique symbol;
declare const intervalIdentifierBrand: unique symbol;

export type TimeoutIdentifier = {
    readonly [timeoutIdentifierBrand]: 'TimeoutIdentifier';
};

export type IntervalIdentifier = {
    readonly [intervalIdentifierBrand]: 'IntervalIdentifier';
};

export type Clock = {
    readonly currentDate: Date;
    readonly currentUnixEpochMilliseconds: number;
    readonly currentUnixEpochMicroseconds: bigint;
    readonly monotonicTimeOriginUnixEpochMicroseconds: bigint;
    readonly currentMonotonicMicroseconds: bigint;
    readonly setTimeout: <HandlerArguments extends readonly unknown[]>(
        handler: (...handlerArguments: HandlerArguments) => void,
        delayInMilliseconds: number,
        ...handlerArguments: HandlerArguments
    ) => TimeoutIdentifier;
    readonly clearTimeout: (timeoutIdentifier: TimeoutIdentifier) => void;
    readonly setInterval: <HandlerArguments extends readonly unknown[]>(
        handler: (...handlerArguments: HandlerArguments) => void,
        delayInMilliseconds: number,
        ...handlerArguments: HandlerArguments
    ) => IntervalIdentifier;
    readonly clearInterval: (intervalIdentifier: IntervalIdentifier) => void;
};

export type TimerDependencies = {
    readonly monotonicTimeOriginMilliseconds: number;
    readonly currentMonotonicMilliseconds: () => number;
    readonly setTimeout: Clock['setTimeout'];
    readonly clearTimeout: Clock['clearTimeout'];
    readonly setInterval: Clock['setInterval'];
    readonly clearInterval: Clock['clearInterval'];
};

export type ClockDependencies = TimerDependencies & {
    readonly currentDate: () => Date;
    readonly currentUnixEpochMilliseconds: () => number;
};

type ClockReadings = ClockDependencies & {
    readonly currentUnixEpochMicroseconds: () => bigint;
};

function millisecondsToMicroseconds(milliseconds: number): bigint {
    return BigInt(Math.floor(milliseconds * Number(microsecondsPerMillisecond)));
}

export function createClockFromReadings(readings: ClockReadings): Clock {
    return {
        get currentDate() {
            return readings.currentDate();
        },

        get currentUnixEpochMilliseconds() {
            return readings.currentUnixEpochMilliseconds();
        },

        get currentUnixEpochMicroseconds() {
            return readings.currentUnixEpochMicroseconds();
        },

        get monotonicTimeOriginUnixEpochMicroseconds() {
            return millisecondsToMicroseconds(readings.monotonicTimeOriginMilliseconds);
        },

        get currentMonotonicMicroseconds() {
            return millisecondsToMicroseconds(readings.currentMonotonicMilliseconds());
        },

        setTimeout: readings.setTimeout,

        clearTimeout: readings.clearTimeout,

        setInterval: readings.setInterval,

        clearInterval: readings.clearInterval
    };
}

export function createClock(dependencies: ClockDependencies): Clock {
    return createClockFromReadings({
        ...dependencies,
        currentUnixEpochMicroseconds() {
            return millisecondsToMicroseconds(dependencies.currentUnixEpochMilliseconds());
        }
    });
}
