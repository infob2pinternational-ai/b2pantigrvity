import React from 'react';

// Decorative seasonal mark; the surrounding link names stay unchanged.
export default function SantaBookingIcon({ className }) {
    return (
        <svg
            viewBox="0 0 32 32"
            width="24"
            height="24"
            aria-hidden="true"
            focusable="false"
            data-santa-booking-icon
            className={className}
        >
            <circle cx="16" cy="16" r="15" fill="#fff5dd" stroke="#d3a857" strokeWidth="1.5" />
            <path d="M7 13c1-6 5-9 10-9 4 0 7 2 9 5l-4 1 2 4H7Z" fill="#aa193a" />
            <circle cx="26" cy="10" r="2.6" fill="#fff" />
            <path d="M8.4 15.2h15.2v4.6c0 4.7-3.6 7.4-7.6 8.4-4-1-7.6-3.7-7.6-8.4Z" fill="#fff" stroke="#c49a70" strokeWidth=".75" />
            <ellipse cx="16" cy="17" rx="6.4" ry="5.2" fill="#f4bd91" />
            <rect x="6.7" y="11.6" width="18.6" height="4" rx="2" fill="#fff" stroke="#c49a70" strokeWidth=".65" />
            <circle cx="13.2" cy="17.3" r=".9" fill="#421a20" />
            <circle cx="18.8" cy="17.3" r=".9" fill="#421a20" />
            <path d="M11 21.7c0-1.4 2.2-2.8 5-1.3 2.8-1.5 5-.1 5 1.3-1.8 1.1-3.4 1.4-5 .4-1.6 1-3.2.7-5-.4Z" fill="#fff" />
        </svg>
    );
}
