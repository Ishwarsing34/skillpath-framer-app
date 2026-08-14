import {  BookOpen} from 'lucide-react'
import { scrollToCourses } from '../utils/scroll';

 
 type Props = {
  setActiveNav: React.Dispatch<React.SetStateAction<string>>;
};


export const  Footer = ({setActiveNav} : Props) =>{


     return  <>
            <footer className="sp-footer">
        <div className="sp-container">
          <div className="sp-footer-content">
            <div className="sp-footer-brand">
              <div className="sp-logo-icon-wrapper">
                <BookOpen className="w-4 h-4 inline" />
              </div>
              Skillpath
            </div>

            <div className="sp-footer-links">
              <a href="#courses" onClick={(e) => { e.preventDefault(); scrollToCourses({setActiveNav}); }}>Courses</a>
              <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToCourses({setActiveNav}); }}>Pricing</a>
              <a href="https://framer.com/developers" target="_blank" rel="noopener noreferrer">Framer Docs</a>
            </div>

            <div className="sp-footer-copy">
              © {new Date().getFullYear()} Skillpath. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
     
     </>
}