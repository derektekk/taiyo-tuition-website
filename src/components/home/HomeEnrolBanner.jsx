import { CalendarCheck } from "lucide-react";
import AnimatedButton from "../AnimatedButton";

/**
 * Sits inside the hero rather than above the nav: the nav is fixed and the
 * hero already pads for it, so a separate strip would need its own offset.
 */
const HomeEnrolBanner = () => (
    <div
        role="region"
        aria-label="2027 enrolments"
        className="flex w-full max-w-[40rem] flex-col items-center gap-3 rounded-2xl bg-primary-deep px-5 py-3.5 text-center text-tertiary shadow-[0_18px_40px_-24px_rgba(20,40,90,0.6)] sm:flex-row sm:justify-between sm:gap-6 sm:py-3 sm:pr-3 sm:text-left"
    >
        <p className="body inline-flex items-center gap-2.5 font-heading font-semibold">
            <CalendarCheck
                className="size-5 shrink-0 text-primary"
                strokeWidth={2}
                aria-hidden="true"
            />
            2027 enrolments are now open
        </p>
        <AnimatedButton
            to="/enroll"
            text="Enrol for 2027"
            className="shrink-0"
        />
    </div>
);

export default HomeEnrolBanner;
