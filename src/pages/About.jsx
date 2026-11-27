import StoryBook from '../components/about/StoryBook.jsx';
import Timeline from '../components/about/Timeline.jsx';
import SkillsFolder from '../components/about/SkillsFolder.jsx';

export default function About() {
  return (
    <>
      <h1 className="visually-hidden">About May Thinzar Htet</h1>
      <StoryBook />
      <Timeline />
      <SkillsFolder />
    </>
  );
}
