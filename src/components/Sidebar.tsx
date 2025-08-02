import { Skills } from "./Skills";
import { Profile } from "./Profile";
import { Education } from "./Education";
import {Courses} from "./Courses";
import { Experience } from "./Experience";

export const Sidebar = () => {
    return (
        <aside className="md:col-span-1">
        {/* // <aside> */}
            {/* Profile Section */}
            < Profile />
            {/* Education Section */}
            <Education/>
            {/* Experience Section */}
            <Experience/>
            {/* Skills Section */}
            <Skills />
            {/* Courses Section */}
            <Courses/>
        </aside>
    )
}