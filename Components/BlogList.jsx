import { blog_data } from "@/Assets/assets";
import { BlogItem } from "./BlogItem";

const BlogList = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 my-10">
      {blog_data.map((item, index) => {
        return (
          <BlogItem
            key={index}
            title={item.title}
            description={item.description}
            image={item.image}
            category={item.category}
          />
        );
      })}
    </div>
  );
};

export default BlogList;
