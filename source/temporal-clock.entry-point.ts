import { createTemporalClock as createTemporalClockFromDependencies } from './temporal-clock.ts';
import type { Clock } from './clock.ts';
import { connectRuntimeTimers } from './runtime-timers.ts';

type TemporalInstant = {
    readonly epochMilliseconds: number;
    readonly epochNanoseconds: bigint;
};

type TemporalClockApi = {
    readonly Now: {
        readonly instant: () => TemporalInstant;
    };
};

type TemporalRuntimeGlobal = Readonly<typeof globalThis> & {
    readonly Temporal?: TemporalClockApi;
};

function readTemporalClockApi(): TemporalClockApi {
    const temporalClockApi = (globalThis as TemporalRuntimeGlobal).Temporal;

    if (temporalClockApi === undefined) {
        throw new ReferenceError('Temporal is not available');
    }

    return temporalClockApi;
}

export function createTemporalClock(): Clock {
    const temporalClockApi = readTemporalClockApi();

    return createTemporalClockFromDependencies({
        currentInstant: temporalClockApi.Now.instant.bind(temporalClockApi.Now),
        ...connectRuntimeTimers()
    });
}
