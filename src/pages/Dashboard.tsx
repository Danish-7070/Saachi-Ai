import { Link } from 'react-router-dom';
import { BookOpen, Clock, TrendingUp, Award } from 'lucide-react';
import { courses, enrolledCourses } from '../data/courses';

export default function Dashboard() {
  const userCourses = enrolledCourses.map(enrolled => {
    const course = courses.find(c => c.id === enrolled.courseId);
    return { ...course, ...enrolled };
  });

  const totalProgress = Math.round(
    enrolledCourses.reduce((acc, curr) => acc + curr.progress, 0) / enrolledCourses.length
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Welcome back, Student!</h1>
          <p className="text-xl text-blue-100">Continue your learning journey</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm font-medium">Enrolled Courses</h3>
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{enrolledCourses.length}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm font-medium">Hours Learned</h3>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">87.5</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm font-medium">Overall Progress</h3>
              <TrendingUp className="h-8 w-8 text-yellow-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{totalProgress}%</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm font-medium">Certificates</h3>
              <Award className="h-8 w-8 text-red-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">1</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">My Courses</h2>
          <div className="space-y-6">
            {userCourses.map(course => (
              <div
                key={course.courseId}
                className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center md:space-x-6">
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full md:w-48 h-32 object-cover rounded-lg mb-4 md:mb-0"
                  />

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{course.title}</h3>
                        <p className="text-gray-600">by {course.instructor}</p>
                      </div>
                      <Link
                        to={`/course/${course.courseId}`}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium whitespace-nowrap"
                      >
                        Continue
                      </Link>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-semibold text-gray-900">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
                        <span>{course.completedLessons} of {course.lessons} lessons completed</span>
                        <span>Last accessed: {new Date(course.lastAccessed).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {[
                {
                  action: 'Completed lesson',
                  course: 'Python Programming for Beginners',
                  time: '2 hours ago'
                },
                {
                  action: 'Started new section',
                  course: 'Complete Machine Learning Bootcamp',
                  time: '1 day ago'
                },
                {
                  action: 'Earned certificate',
                  course: 'UI/UX Design Fundamentals',
                  time: '3 days ago'
                }
              ].map((activity, index) => (
                <div key={index} className="flex items-start space-x-4 pb-4 border-b last:border-b-0">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.course}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recommended Courses</h2>
            <div className="space-y-4">
              {courses
                .filter(c => !enrolledCourses.find(e => e.courseId === c.id))
                .slice(0, 3)
                .map(course => (
                  <Link
                    key={course.id}
                    to={`/course/${course.id}`}
                    className="flex items-start space-x-4 pb-4 border-b last:border-b-0 hover:bg-gray-50 -mx-2 px-2 py-2 rounded transition-colors"
                  >
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-20 h-14 object-cover rounded"
                    />
                    <div className="flex-1">
                      <p className="text-gray-900 font-medium text-sm line-clamp-2">{course.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{course.instructor}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500">{course.category}</span>
                        <span className="text-sm font-bold text-gray-900">${course.price}</span>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
