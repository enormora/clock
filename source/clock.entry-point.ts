import {
    createClock as createClockFromDependencies,
    type Clock as RuntimeClock,
    type IntervalIdentifier as RuntimeIntervalIdentifier,
    type TimeoutIdentifier as RuntimeTimeoutIdentifier
} from './clock.ts';
import { connectRuntimeTimers } from './runtime-timers.ts';

export type Clock = RuntimeClock;
export type TimeoutIdentifier = RuntimeTimeoutIdentifier;
export type IntervalIdentifier = RuntimeIntervalIdentifier;

export function createClock(): RuntimeClock {
    return createClockFromDependencies({
        currentDate() {
            return new Date();
        },
        currentUnixEpochMilliseconds() {
            return Date.now();
        },
        ...connectRuntimeTimers()
    });
}
