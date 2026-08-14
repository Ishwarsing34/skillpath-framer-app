 
 type Props = {
  setActiveNav: React.Dispatch<React.SetStateAction<string>>;
};


 export  const scrollToCourses = ({setActiveNav} : Props) => {
    setActiveNav('courses');
    const el = document.querySelector('.sp-courses-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };