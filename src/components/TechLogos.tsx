// Inline SVG logos for the tech stack — each returns a 32×32 SVG
// Colors are kept white / light-gray so they look good on dark backgrounds.

export function AWSLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path
        d="M12.2 18.5l-1.7 5.6h3.4l-1.7-5.6zm-.6-1.5h1.3l3.5 9.5h-1.5l-.8-2.3h-3.7l-.8 2.3H8.1l3.5-9.5z"
        fill="#FF9900"
      />
      <path
        d="M19.5 17l-2.6 9.5h1.3l.7-2.7 1.8-5.3 1.8 5.3.7 2.7h1.3L22 17h-2.5z"
        fill="#FF9900"
      />
      <path
        d="M27 21.3c0-.8-.3-1.5-.8-2s-1.2-.7-2-.7c-.5 0-.9.1-1.3.3l.4 1c.3-.2.6-.2.9-.2.4 0 .8.1 1 .4.3.3.4.7.4 1.1v.3c-.4-.2-.8-.3-1.3-.3-.8 0-1.4.2-1.9.6s-.7 1-.7 1.7c0 .6.2 1.1.6 1.5.4.4.9.5 1.5.5.7 0 1.3-.3 1.8-.9v.8h1.3v-4.1zm-1.4 2.2c0 .5-.2.9-.5 1.2-.3.3-.7.4-1.1.4-.3 0-.5-.1-.7-.3-.2-.2-.3-.4-.3-.7 0-.4.1-.7.4-.9.3-.2.6-.3 1.1-.3.4 0 .8.1 1.1.3v.3z"
        fill="#FF9900"
      />
      <path
        d="M11.5 28.5c3 1.8 6.8 2.5 10 1.2.4-.2.1-.5-.4-.3-3 1-6.3.5-8.9-1.2-.4-.3-.8.1-.7.3z"
        fill="#FF9900"
      />
      <path
        d="M30.5 27c-.3-.4-2-.2-2.8-.1-.2 0-.3-.2-.1-.3 1.3-1 3.5-.7 3.8-.4.3.3-.1 2.5-1.3 3.5-.2.2-.4.1-.3-.1.3-.7.9-2.3.7-2.6z"
        fill="#FF9900"
      />
    </svg>
  );
}

export function AzureLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path
        d="M16.5 8L9 30h5.5l1.5-4.5h7L22 30h5.5L21 8h-4.5zm.8 14L20 13l2.7 9h-5.4z"
        fill="#0089D6"
      />
      <path d="M24 30l-7-9.5L13.5 30H24z" fill="#0089D6" opacity="0.6" />
    </svg>
  );
}

export function GCPLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path
        d="M25.2 14.3l2.7-2.7.2-1.1A12.4 12.4 0 0 0 8.3 16l.9-.1 5.4-.9.5-.4a7 7 0 0 1 10.1-.3z"
        fill="#EA4335"
      />
      <path
        d="M31.2 16a12.4 12.4 0 0 0-3.1-5.5l-3.8 3.8a7 7 0 0 1 2.6 5.5v.7a3.5 3.5 0 1 1 0 7H20l-.7.7v4.2l.7.7h6.9a8.9 8.9 0 0 0 4.3-16.1z"
        fill="#4285F4"
      />
      <path
        d="M13.1 33.1H20v-5.4h-6.9a3.5 3.5 0 0 1-1.4-.3l-1 .3-2.7 2.7-.3 1a8.8 8.8 0 0 0 5.4 2.7z"
        fill="#34A853"
      />
      <path
        d="M13.1 14.3a8.9 8.9 0 0 0-5.4 15.8l4-4a3.5 3.5 0 1 1 4.7-4.7l4-4a8.9 8.9 0 0 0-7.3-3.1z"
        fill="#FBBC05"
      />
    </svg>
  );
}

export function KubernetesLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path
        d="M20 6a1.2 1.2 0 0 0-.5.1l-11 5.5a1.2 1.2 0 0 0-.6.9l-1 12.2c0 .3.1.7.4.9l8.5 9a1.2 1.2 0 0 0 .9.4h7.6c.3 0 .6-.1.9-.4l8.5-9c.2-.2.4-.6.4-.9l-1-12.2a1.2 1.2 0 0 0-.6-.9l-11-5.5a1.2 1.2 0 0 0-.5-.1z"
        fill="#326CE5"
      />
      <path
        d="M20 11.5l-1 3.5.3 1L20 17l1-.5.3-1-1.3-4zm-4 6l-3.5 1 .5 1L15 20l.5-1-.5-1.5zm8 0l-.5 1 .5 1.5L26 20l1.5-.5.5-1-3.5-1zM20 21a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2.5 3l-1.5.5-1 3.5 1 .5 2.5-3-.5-1-.5-.5zm5 0l-.5.5-.5 1 2.5 3 1-.5-1-3.5-1.5-.5z"
        fill="white"
      />
    </svg>
  );
}

export function DockerLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path
        d="M33 17.5c-.7-.5-2.2-.7-3.4-.4-.2-1.3-.8-2.4-1.9-3.3l-.7-.5-.5.7c-.6 1-1 2.2-.8 3.3.1.6.3 1.2.7 1.7-.5.3-1 .5-1.5.6A7 7 0 0 1 23 20H6.5l-.1.8c0 2 .5 4 1.6 5.6 1.4 1.8 3.3 2.7 5.8 2.7 4.8 0 8.5-2.2 10.8-7a4.7 4.7 0 0 1 4.5-.5c1 .5 1.6 1.2 1.9 2.2l.3.6.7-.3c1.4-.7 2.2-1.8 2.3-3.2l.1-.6-.4-.3z"
        fill="#2496ED"
      />
      <rect x="18" y="10" width="3.5" height="3" rx=".3" fill="#2496ED" />
      <rect x="18" y="14" width="3.5" height="3" rx=".3" fill="#2496ED" />
      <rect x="13.5" y="14" width="3.5" height="3" rx=".3" fill="#2496ED" />
      <rect x="9" y="14" width="3.5" height="3" rx=".3" fill="#2496ED" />
      <rect x="13.5" y="10" width="3.5" height="3" rx=".3" fill="#2496ED" />
      <rect x="22.5" y="14" width="3.5" height="3" rx=".3" fill="#2496ED" />
    </svg>
  );
}

export function TerraformLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path d="M15.5 9v7.5l6.5 3.7V12.7L15.5 9z" fill="#7B42BC" />
      <path d="M23 12.7v7.5l6.5-3.7V9L23 12.7z" fill="#7B42BC" opacity="0.6" />
      <path d="M8 5.3v7.5l6.5 3.7V9L8 5.3z" fill="#7B42BC" opacity="0.6" />
      <path d="M15.5 27.2v7.5L22 31v-7.5l-6.5 3.7z" fill="#7B42BC" />
    </svg>
  );
}

export function PostgreSQLLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path
        d="M28 11c-1-1.6-2.6-2.7-4.5-3.2S19 7.3 17 8c-1.4.5-2.6 1.3-3.4 2.3-1 1.2-1.5 2.6-1.6 4.2-.1 2 .3 4 1.2 6 1.2 2.7 2.8 4.5 4.5 5 .6.2 1.2.2 1.7 0l.3-.2c.1 1.4.3 2.4.7 3 .5.8 1.3 1.3 2.2 1.3h.4c1.2-.3 1.9-1 2.2-2.2.2-.7.3-1.8.4-3.3a6 6 0 0 0 2-1.3c1.2-1.2 2-2.8 2.2-5 .2-2-.1-3.8-.8-5.8zm-2.7 10.3c-.2 1.5-.7 2.6-1.4 3.3l-.3.3c0-1.3 0-2.6.2-3.5.2-1 .5-1.7.8-2l.2-.2c.3.7.5 1.4.5 2.1z"
        fill="#336791"
      />
      <path
        d="M20 14c-.4 0-.7.5-.7 1.2 0 .7.3 1.2.7 1.2s.7-.5.7-1.2c0-.7-.3-1.2-.7-1.2z"
        fill="#336791"
      />
      <path
        d="M24 13.5c-.4 0-.7.5-.7 1.2 0 .7.3 1.2.7 1.2s.7-.5.7-1.2c0-.7-.3-1.2-.7-1.2z"
        fill="#336791"
      />
    </svg>
  );
}

export function MongoDBLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path
        d="M20.7 6.3c-.2-.3-.4-.5-.5-.8l-.1-.1c-.6 1-1 1.7-1.1 1.8C16 11 15 14.3 15.5 18c.4 2.5 1.5 4.6 3.2 6.3.2.2.3.4.5.7l.2.4c.1-.4.1-.8.2-1.2 0-.1.1-.2.1-.2.5.2.8.6 1 1.1.2.6.3 1.2.2 1.8 0 .8-.1 1.6-.3 2.4-.1.4-.2.8-.4 1.2-.1.3-.2.5-.3.8l.2-.2c1.6-1.5 2.8-3.3 3.6-5.4.9-2.4 1.1-4.9.7-7.4-.3-1.9-1-3.6-2-5.2-.7-1.2-1.5-2.4-2.3-3.5l-.4-.5v-.3z"
        fill="#00ED64"
      />
      <path
        d="M19.8 25.5c-.1-.3-.3-.5-.5-.8 0 0-.1.5-.1.8v1.8l.1 3.8h.5l.2-2c.1-.5.1-1 .1-1.5 0-.7-.1-1.4-.3-2.1z"
        fill="#00402F"
      />
    </svg>
  );
}

export function RedisLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path
        d="M34 22.3c0 1.5-5.4 3.8-14 3.8S6 23.8 6 22.3v-4.5c0 1.5 5.4 3.7 14 3.7s14-2.2 14-3.7v4.5z"
        fill="#D82C20"
      />
      <path
        d="M34 17.8c0 1.5-5.4 3.7-14 3.7S6 19.3 6 17.8v-4.5c0 1.5 5.4 3.7 14 3.7s14-2.2 14-3.7v4.5z"
        fill="#D82C20"
        opacity="0.9"
      />
      <path
        d="M34 13.3c0 1.5-5.4 3.7-14 3.7S6 14.8 6 13.3 11.4 9.5 20 9.5s14 2.3 14 3.8z"
        fill="#D82C20"
      />
      <path d="M22.5 11.5l-2.5 1-2.5-1 2.5-1 2.5 1z" fill="white" />
      <path
        d="M17 12.5l-3-1 3-1.2v2.2zm6-2.2l3 1.2-3 1V10.3z"
        fill="white"
        opacity="0.7"
      />
    </svg>
  );
}

export function KafkaLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <circle cx="20" cy="20" r="3" fill="white" />
      <circle
        cx="20"
        cy="11"
        r="2.5"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
      />
      <circle
        cx="27.5"
        cy="15.5"
        r="2.5"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
      />
      <circle
        cx="27.5"
        cy="24.5"
        r="2.5"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
      />
      <circle
        cx="20"
        cy="29"
        r="2.5"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
      />
      <circle
        cx="12.5"
        cy="24.5"
        r="2.5"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
      />
      <circle
        cx="12.5"
        cy="15.5"
        r="2.5"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
      />
      <line
        x1="20"
        y1="17"
        x2="20"
        y2="13.5"
        stroke="white"
        strokeWidth="1.2"
      />
      <line
        x1="22.5"
        y1="18"
        x2="25.5"
        y2="16.5"
        stroke="white"
        strokeWidth="1.2"
      />
      <line
        x1="22.5"
        y1="22"
        x2="25.5"
        y2="23.5"
        stroke="white"
        strokeWidth="1.2"
      />
      <line
        x1="20"
        y1="23"
        x2="20"
        y2="26.5"
        stroke="white"
        strokeWidth="1.2"
      />
      <line
        x1="17.5"
        y1="22"
        x2="14.5"
        y2="23.5"
        stroke="white"
        strokeWidth="1.2"
      />
      <line
        x1="17.5"
        y1="18"
        x2="14.5"
        y2="16.5"
        stroke="white"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function ElasticsearchLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path d="M8 20c0-5.2 3.3-9.6 8-11.3A12 12 0 0 0 8 20z" fill="#FEC514" />
      <path
        d="M8 20a12 12 0 0 0 8 11.3C11.3 29.6 8 25.2 8 20z"
        fill="#00BFB3"
      />
      <rect x="10" y="18" width="18" height="4" rx="2" fill="#F04E98" />
      <path d="M32 20c0 5.2-3.3 9.6-8 11.3A12 12 0 0 0 32 20z" fill="#1BA9F5" />
      <path
        d="M32 20a12 12 0 0 0-8-11.3c4.7 1.7 8 6.1 8 11.3z"
        fill="#93C90E"
      />
    </svg>
  );
}

export function GrafanaLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <circle cx="20" cy="20" r="12" fill="#F46800" opacity="0.15" />
      <circle cx="20" cy="20" r="8" fill="#F46800" opacity="0.3" />
      <circle cx="20" cy="20" r="4.5" fill="#F46800" />
      <path
        d="M20 8v4m0 16v4m12-12h-4M12 20H8m17.5-8.5l-3 3m-9 9l-3 3m15 0l-3-3m-9-9l-3-3"
        stroke="#F46800"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PrometheusLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <circle cx="20" cy="20" r="12" fill="#E6522C" />
      <path
        d="M20 10v4m-5.5 1.5h11M14 19h12m-11 3.5h10M15 26h10M17 29h6"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M20 30v2" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function JenkinsLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <circle cx="20" cy="18" r="10" fill="#D33833" />
      <circle cx="20" cy="18" r="8" fill="#EF3D3A" />
      <circle cx="17" cy="16" r="1.5" fill="white" />
      <circle cx="23" cy="16" r="1.5" fill="white" />
      <circle cx="17" cy="16" r=".7" fill="#335061" />
      <circle cx="23" cy="16" r=".7" fill="#335061" />
      <path
        d="M16.5 21c0 0 1.5 2 3.5 2s3.5-2 3.5-2"
        stroke="white"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M15 10c1-2 3-3 5-3s4 1 5 3"
        stroke="#D33833"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function GitLabLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <path d="M20 33L26 15H14l6 18z" fill="#E24329" />
      <path d="M20 33l-6-18H7l13 18z" fill="#FC6D26" />
      <path d="M20 33l6-18h7L20 33z" fill="#FC6D26" />
      <path d="M7 15l-2 6.2c-.2.5 0 1.1.4 1.4L20 33 7 15z" fill="#FCA326" />
      <path d="M33 15l2 6.2c.2.5 0 1.1-.4 1.4L20 33l13-18z" fill="#FCA326" />
      <path d="M7 15h7l-3-9.2c-.1-.4-.7-.4-.8 0L7 15z" fill="#E24329" />
      <path d="M33 15h-7l3-9.2c.1-.4.7-.4.8 0L33 15z" fill="#E24329" />
    </svg>
  );
}

export function AnsibleLogo() {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-8 h-8"
    >
      <circle cx="20" cy="20" r="12" fill="#1A1918" />
      <path d="M20.5 13l5.5 14-8-6.2 2.5-7.8z" fill="white" />
      <path
        d="M26 27l-5.5-14-.5 1.5 4 9-5.5-4.2L17 21l9 6z"
        fill="white"
        opacity="0.6"
      />
      <path d="M14 26l6-5-3.5 1L14 26z" fill="white" />
    </svg>
  );
}

// Map technology names to their logo components
export const TECH_LOGOS: Record<string, () => React.ReactNode> = {
  "AWS GovCloud": AWSLogo,
  "Microsoft Azure": AzureLogo,
  "Google Cloud": GCPLogo,
  Kubernetes: KubernetesLogo,
  Docker: DockerLogo,
  Terraform: TerraformLogo,
  PostgreSQL: PostgreSQLLogo,
  MongoDB: MongoDBLogo,
  Redis: RedisLogo,
  Kafka: KafkaLogo,
  Elasticsearch: ElasticsearchLogo,
  Grafana: GrafanaLogo,
  Prometheus: PrometheusLogo,
  Jenkins: JenkinsLogo,
  "GitLab CI": GitLabLogo,
  Ansible: AnsibleLogo,
};
