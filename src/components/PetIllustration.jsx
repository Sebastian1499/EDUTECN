export default function PetIllustration({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <path d="M24 49c5-7 9-11 16-11s11 4 16 11c5 7 3 16-5 17-4 .5-7-2-11-2s-7 2.5-11 2c-8-1-10-10-5-17Z" fill="#DCE8FF" />
      <ellipse cx="17" cy="33" rx="7" ry="10" transform="rotate(-25 17 33)" fill="#DCE8FF" />
      <ellipse cx="32" cy="23" rx="7" ry="10" transform="rotate(-10 32 23)" fill="#DCE8FF" />
      <ellipse cx="48" cy="23" rx="7" ry="10" transform="rotate(10 48 23)" fill="#DCE8FF" />
      <ellipse cx="63" cy="33" rx="7" ry="10" transform="rotate(25 63 33)" fill="#DCE8FF" />
      <path d="M40 46v12M34 52h12" stroke="#C62828" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
