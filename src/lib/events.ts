/** Asks the header to look again at the ground beneath it, when something
    other than the scroll has changed it (a before/after divider on the move). */
export const REGROUND = 'rs:reground';

/** Something has slid over a 3D stage, or off it: `[data-covered]` was set or
    removed on one of the stage's ancestors. */
export const COVERED = 'rs:covered';
