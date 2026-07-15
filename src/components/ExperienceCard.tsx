type ExperienceCardProps = {
  date: string;
  title: string;
  description: string;
  tags: string[];
};

const ExperienceCard = ({ date, title, description, tags }: ExperienceCardProps) => {
  return (
    <div className="mb-12">
      <p className="text-sm text-gray-500 font-semibold tracking-wider">{date}</p>
      <h4 className="text-xl font-bold text-white mt-2">{title}</h4>
      <p className="mt-3 text-[17px] text-[#97a7bb] leading-relaxed">{description}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills used">
        {tags.map((tag) => (
          <li
            key={tag}
            className="text-sky-300 bg-sky-900/60 px-3 py-1 rounded-full text-sm font-medium"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceCard;
