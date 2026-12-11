import t from "./t.png";

export default function P() {
  return (
    <section className="flex min-h-screen w-full justify-center bg-canvas px-4 py-8 text-ink sm:px-6 sm:py-12 lg:py-16">
      <div className="w-full max-w-page rounded-2xl border-2 border-line bg-surface p-4 shadow-[var(--shadow)] sm:p-6 lg:p-8">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl">
              Project Overview
            </h2>
            <p className="max-w-prose text-base leading-relaxed text-muted sm:text-lg">
              Mern Socialmedia web application focusing on learning building api,handling request
              and response,debugging,real wrold project
            </p>
            <p className="max-w-prose text-base leading-relaxed text-red-500 sm:text-lg">
              Due to some issuses i am unable to host this project here is github{" "}
              <a
                href="https://github.com/pradattaaryal/social"
                className="font-medium text-blue-500 underline"
              >
                link
              </a>
            </p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <h3 className="text-lg">Key Features</h3>
                <ul className="mt-2 space-y-2 text-sm text-muted sm:text-base">
                  <li className="flex items-start">
                    <CheckIcon className="mr-2 mt-1 h-4 w-4 shrink-0" />
                    Responsive and mobile-friendly design
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="mr-2 mt-1 h-4 w-4 shrink-0" />
                    Intuitive user interface with smooth interactions
                  </li>
                  <li className="flex items-start">
                    <CheckIcon className="mr-2 mt-1 h-4 w-4 shrink-0" />
                    create post,like,save,follow.view others e.t.c functionalities
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg">Project Details</h3>
                <ul className="mt-2 space-y-2 text-sm text-muted sm:text-base">
                  <li className="flex items-center">
                    <CalendarIcon className="mr-2 h-4 w-4 shrink-0" />
                    Completed: April 2024
                  </li>
                  <li className="flex items-center">
                    <UserIcon className="mr-2 h-4 w-4 shrink-0" />
                    For learning purpose
                  </li>
                  <li className="flex items-center">
                    <TagIcon className="mr-2 h-4 w-4 shrink-0" />
                    Category: Web Application
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="min-w-0">
            <img
              alt="Project Screenshot"
              className="h-auto w-full rounded-xl border-2 border-line object-contain shadow-[var(--shadow)]"
              src={t}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CalendarIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}

function CheckIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function TagIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
      <path d="M7 7h.01" />
    </svg>
  );
}

function UserIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
