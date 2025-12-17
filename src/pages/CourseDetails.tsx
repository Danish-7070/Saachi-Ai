import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Users, BookOpen, Award, PlayCircle } from 'lucide-react';
import { courses } from '../data/courses';

export default function CourseDetails() {
  const { id } = useParams();
  const course = courses.find(c => c.id === Number(id));

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Course Not Found</h2>
          <Link to="/courses" className="text-blue-600 hover:underline">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-sm font-semibold text-blue-400 bg-blue-900 px-3 py-1 rounded-full">
                  {course.category}
                </span>
                <span className="text-sm text-gray-300">{course.level}</span>
              </div>

              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>

              <p className="text-xl text-gray-300 mb-6">{course.description}</p>

              <div className="flex items-center space-x-6 text-sm mb-6">
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-gray-300">({course.reviews} reviews)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <img
                  src={`https://ui-avatars.com/api/?name=${course.instructor}&background=3B82F6&color=fff`}
                  alt={course.instructor}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="text-sm text-gray-400">Instructor</p>
                  <p className="font-semibold">{course.instructor}</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-1">
              <div className="bg-white rounded-lg shadow-xl overflow-hidden sticky top-20">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="text-4xl font-bold text-gray-900 mb-6">
                    ${course.price}
                  </div>

                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-3">
                    Enroll Now
                  </button>

                  <button className="w-full bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                    Add to Wishlist
                  </button>

                  <div className="mt-6 space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Clock className="h-5 w-5" />
                        <span>Duration</span>
                      </div>
                      <span className="font-semibold text-gray-900">{course.duration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <BookOpen className="h-5 w-5" />
                        <span>Lessons</span>
                      </div>
                      <span className="font-semibold text-gray-900">{course.lessons}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Award className="h-5 w-5" />
                        <span>Certificate</span>
                      </div>
                      <span className="font-semibold text-gray-900">Yes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What You'll Learn</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  'Master the fundamentals and advanced concepts',
                  'Build real-world projects from scratch',
                  'Learn industry best practices',
                  'Get hands-on experience with latest tools',
                  'Understand complex topics with ease',
                  'Prepare for professional certifications',
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600 text-sm">✓</span>
                      </div>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Content</h2>
              <div className="space-y-4">
                {[
                  { title: 'Introduction and Setup', lessons: 5, duration: '45 min' },
                  { title: 'Core Concepts', lessons: 12, duration: '2h 30min' },
                  { title: 'Practical Applications', lessons: 15, duration: '3h 15min' },
                  { title: 'Advanced Topics', lessons: 18, duration: '4h 20min' },
                  { title: 'Real-World Projects', lessons: 10, duration: '5h 10min' },
                ].map((section, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <PlayCircle className="h-5 w-5 text-blue-600" />
                        <span className="font-semibold text-gray-900">{section.title}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {section.lessons} lessons • {section.duration}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">About the Instructor</h2>
              <div className="flex items-start space-x-4">
                <img
                  src={`https://ui-avatars.com/api/?name=${course.instructor}&background=3B82F6&color=fff&size=128`}
                  alt={course.instructor}
                  className="w-24 h-24 rounded-full"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.instructor}</h3>
                  <p className="text-gray-600 mb-4">
                    Expert instructor with over 10 years of industry experience. Passionate about
                    teaching and helping students achieve their learning goals. Has taught over
                    50,000 students worldwide and maintains a 4.8+ average rating.
                  </p>
                  <div className="flex items-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span>4.8 Instructor Rating</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>50K+ Students</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Course Features</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center space-x-3">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">Lifetime access</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">30-day money-back guarantee</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">Downloadable resources</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">Certificate of completion</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">Mobile and TV access</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Need Help?</h3>
              <p className="text-sm text-gray-700 mb-4">
                Have questions about this course? Our support team is here to help.
              </p>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
