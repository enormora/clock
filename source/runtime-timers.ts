import type { IntervalIdentifier, TimeoutIdentifier, TimerDependencies } from './clock.ts';

export function connectRuntimeTimers(): TimerDependencies {
    return {
        monotonicTimeOriginMilliseconds: globalThis.performance.timeOrigin,
        currentMonotonicMilliseconds: globalThis.performance.now.bind(globalThis.performance),
        setTimeout(handler, delayInMilliseconds, ...handlerArguments) {
            return globalThis.setTimeout(
                handler,
                delayInMilliseconds,
                ...handlerArguments
            ) as unknown as TimeoutIdentifier;
        },
        clearTimeout(timeoutIdentifier) {
            globalThis.clearTimeout(timeoutIdentifier as unknown as ReturnType<typeof globalThis.setTimeout>);
        },
        setInterval(handler, delayInMilliseconds, ...handlerArguments) {
            return globalThis.setInterval(
                handler,
                delayInMilliseconds,
                ...handlerArguments
            ) as unknown as IntervalIdentifier;
        },
        clearInterval(intervalIdentifier) {
            globalThis.clearInterval(intervalIdentifier as unknown as ReturnType<typeof globalThis.setInterval>);
        }
    };
}
