import Image, { type StaticImageData } from "next/image";

type ProjectCardProps = {
  date: string;
  title: string;
  description: string;
  tags: string[];
  url: string;
  image?: StaticImageData;
};

const ProjectCard = ({ date, title, description, tags, url, image }: ProjectCardProps) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block mb-12"
      aria-label={`View project ${title} (opens in a new tab)`}
    >
      {image && (
        <div className="float-right ml-5 mb-2 overflow-hidden rounded-lg ring-1 ring-white/10 shadow-lg shadow-black/30 transition duration-300 group-hover:ring-sky-400/40 group-hover:shadow-sky-900/30">
          <Image
            src={image}
            alt=""
            width={336}
            height={200}
            quality={90}
            sizes="(min-width: 640px) 336px, 260px"
            className="h-[78px] w-[130px] sm:h-[100px] sm:w-[168px] object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
      <p className="text-sm text-gray-500 font-semibold tracking-wider">{date}</p>
      <h4 className="text-xl font-bold text-white mt-2 group-hover:text-sky-400 transition-colors duration-300">
        {title}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="inline-block h-5 w-5 ml-1.5 align-middle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
          aria-hidden="true"
        >
          <path d="M12 6H7a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-5m-6 0l7.5-7.5M15 3h6v6" />
        </svg>
      </h4>
      <p className="mt-3 text-[17px] text-[#97a7bb] leading-relaxed">{description}</p>
      <ul className="clear-both mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
        {tags.map((tag) => (
          <li
            key={tag}
            className="text-sky-300 bg-sky-900/60 px-3 py-1 rounded-full text-sm font-medium"
          >
            {tag}
          </li>
        ))}
      </ul>
    </a>
  );
};

export default ProjectCard;
