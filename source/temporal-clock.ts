import { type Clock, createClockFromReadings, type TimerDependencies } from './clock.ts';

type TemporalInstant = {
    readonly epochMilliseconds: number;
    readonly epochNanoseconds: bigint;
};

export type TemporalClockDependencies = TimerDependencies & {
    readonly currentInstant: () => TemporalInstant;
};

const nanosecondsPerMicrosecond = 1000n;

export function createTemporalClock(dependencies: TemporalClockDependencies): Clock {
    const { currentInstant, ...timers } = dependencies;

    return createClockFromReadings({
        ...timers,
        currentDate() {
            return new Date(currentInstant().epochMilliseconds);
        },
        currentUnixEpochMilliseconds() {
            return currentInstant().epochMilliseconds;
        },
        currentUnixEpochMicroseconds() {
            return currentInstant().epochNanoseconds / nanosecondsPerMicrosecond;
        }
    });
}
