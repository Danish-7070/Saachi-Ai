import { Star, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Course } from '../data/courses';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link to={`/course/${course.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-48 object-cover"
        />
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              {course.category}
            </span>
            <span className="text-xs text-gray-500">{course.level}</span>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 flex-1">
            {course.title}
          </h3>

          <p className="text-sm text-gray-600 mb-3">by {course.instructor}</p>

          <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{course.students.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="font-semibold text-gray-900">{course.rating}</span>
              <span className="text-sm text-gray-500">({course.reviews})</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">${course.price}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
