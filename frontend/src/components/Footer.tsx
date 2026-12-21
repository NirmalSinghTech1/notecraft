export default function Footer() {
  const currentYear: number = new Date().getFullYear();
  return (
    <footer className="text-center self-end w-full py-1 mt-20 text-secondary backdrop-blur-2xl bg-gray-500/30 md:max-w-9/10 mx-auto sm:rounded-t-lg">
      <p className="text-[13px]">
        &copy; {currentYear} NoteCraft by Nirmal Singh | All rights reserved.
      </p>
    </footer>
  );
}
