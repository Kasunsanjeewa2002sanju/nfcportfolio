import { Portfolio } from '@/lib/types';

interface Props {
  portfolio: Portfolio;
}

export default function PortfolioHeader({ portfolio }: Props) {
  return (
    <header className="relative">
      {/* Cover Image or Gradient */}
      <div className="h-48 md:h-64 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
        {portfolio.coverUrl && (
          <img
            src={portfolio.coverUrl}
            alt="Cover"
            className="w-full h-full object-cover opacity-50"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
      </div>

      {/* Profile Info */}
      <div className="max-w-2xl mx-auto px-6 -mt-20 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Avatar */}
          <div className="w-32 h-32 rounded-full border-4 border-dark overflow-hidden bg-gray-800 mb-4">
            {portfolio.avatarUrl ? (
              <img
                src={portfolio.avatarUrl}
                alt={portfolio.fullName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-4xl font-bold text-gray-600">
                {portfolio.fullName.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Name & Title */}
          <h1 className="text-3xl font-bold text-white mb-1">
            {portfolio.fullName}
          </h1>
          
          {portfolio.roleTitle && (
            <p className="text-lg text-gray-300">
              {portfolio.roleTitle}
              {portfolio.company && (
                <span className="text-gray-400"> @ {portfolio.company}</span>
              )}
            </p>
          )}

          {portfolio.location && (
            <p className="text-sm text-gray-400 flex items-center gap-1 mt-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {portfolio.location}
            </p>
          )}
        </div>
      </div>
    </header>
  );
}
