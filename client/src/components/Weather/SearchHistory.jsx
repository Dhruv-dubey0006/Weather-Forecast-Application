/**
 * Search History Component
 * Display recent and unique searches with statistics
 */

import { useState } from 'react';
import { FiClock, FiTrendingUp, FiTrash2, FiX } from 'react-icons/fi';
import { Card, Button, Badge } from '../Common';
import { Skeleton } from '../UI';

const SearchHistory = ({
  recentSearches = [],
  uniqueSearches = [],
  stats = null,
  loading = false,
  onSelectSearch,
  onDeleteSearch,
  onClearHistory,
}) => {
  const [activeTab, setActiveTab] = useState('recent');

  if (loading) {
    return (
      <Card title="Search History" icon={FiClock} glass>
        <div className="space-y-2">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </Card>
    );
  }

  const hasSearches = recentSearches.length > 0 || uniqueSearches.length > 0;

  return (
    <Card title="Search History" icon={FiClock} glass>
      {hasSearches ? (
        <div className="space-y-4">
          {/* Statistics */}
          {stats && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <StatBox
                label="Total Searches"
                value={stats.totalSearches}
                icon="📊"
              />
              <StatBox
                label="Unique Cities"
                value={stats.uniqueCities}
                icon="🌍"
              />
              <StatBox
                label="Unique Countries"
                value={stats.uniqueCountries}
                icon="🗺️"
              />
            </div>
          )}

          {/* Tabs */}
          <div className="flex gap-2 border-b border-white/20">
            <button
              onClick={() => setActiveTab('recent')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'recent'
                  ? 'text-primary-500 border-b-2 border-primary-500'
                  : 'text-dark-500 hover:text-dark-700'
              }`}
            >
              <FiClock className="w-4 h-4 inline mr-2" />
              Recent
            </button>
            <button
              onClick={() => setActiveTab('unique')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'unique'
                  ? 'text-primary-500 border-b-2 border-primary-500'
                  : 'text-dark-500 hover:text-dark-700'
              }`}
            >
              <FiTrendingUp className="w-4 h-4 inline mr-2" />
              Top Searches
            </button>
          </div>

          {/* Recent Searches Tab */}
          {activeTab === 'recent' && (
            <div className="space-y-2">
              {recentSearches.length > 0 ? (
                recentSearches.map((search) => (
                  <SearchItem
                    key={search._id}
                    search={search}
                    showCount={false}
                    onSelect={() =>
                      onSelectSearch(search.city, search.country)
                    }
                    onDelete={() => onDeleteSearch(search._id)}
                  />
                ))
              ) : (
                <p className="text-dark-500 text-sm text-center py-4">
                  No recent searches
                </p>
              )}
            </div>
          )}

          {/* Unique Searches Tab */}
          {activeTab === 'unique' && (
            <div className="space-y-2">
              {uniqueSearches.length > 0 ? (
                uniqueSearches.map((search, idx) => (
                  <SearchItem
                    key={`${search.city}-${search.country}-${idx}`}
                    search={search}
                    showCount={true}
                    onSelect={() =>
                      onSelectSearch(search.city, search.country)
                    }
                    onDelete={() => {}}
                  />
                ))
              ) : (
                <p className="text-dark-500 text-sm text-center py-4">
                  No search statistics available
                </p>
              )}
            </div>
          )}

          {/* Top Searches */}
          {stats?.topSearches && stats.topSearches.length > 0 && (
            <div className="mt-4 pt-4 border-t border-white/20">
              <h4 className="text-sm font-semibold text-dark-900 mb-3">
                🔥 Top Searches
              </h4>
              <div className="flex flex-wrap gap-2">
                {stats.topSearches.slice(0, 5).map((search, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      onSelectSearch(search.city, search.country)
                    }
                    className="flex items-center gap-1 px-3 py-1.5 bg-warning-100/50 hover:bg-warning-100 text-warning-900 rounded-full text-sm transition-colors"
                  >
                    #{idx + 1} {search.displayName}
                    <span className="text-xs font-bold">
                      ×{search.searchCount}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Clear History Button */}
          <div className="mt-4 pt-4 border-t border-white/20">
            <Button
              variant="danger"
              size="sm"
              fullWidth
              icon={FiTrash2}
              onClick={onClearHistory}
            >
              Clear All History
            </Button>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <FiClock className="w-12 h-12 text-dark-300 mx-auto mb-2" />
          <p className="text-dark-500">No search history yet</p>
          <p className="text-sm text-dark-400">
            Searches will appear here as you use the app
          </p>
        </div>
      )}
    </Card>
  );
};

/**
 * Search Item Component
 */
const SearchItem = ({ search, showCount, onSelect, onDelete }) => {
  return (
    <div className="flex items-center justify-between p-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors group">
      <button
        onClick={onSelect}
        className="flex-1 text-left"
      >
        <div className="flex items-center gap-2">
          <span className="text-dark-900 font-medium">
            {search.displayName}
          </span>
          {showCount && (
            <Badge variant="primary" size="sm">
              ×{search.searchCount}
            </Badge>
          )}
        </div>
        {search.searchedAt && (
          <p className="text-xs text-dark-500 mt-1">
            {formatDate(search.searchedAt)}
          </p>
        )}
      </button>
      {onDelete && (
        <button
          onClick={onDelete}
          className="p-1.5 text-dark-400 hover:text-danger-600 opacity-0 group-hover:opacity-100 transition-all"
          title="Delete"
        >
          <FiX className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

/**
 * Stat Box Component
 */
const StatBox = ({ label, value, icon }) => (
  <div className="bg-white/10 rounded-lg p-3 text-center">
    <p className="text-2xl mb-1">{icon}</p>
    <p className="text-sm text-dark-500">{label}</p>
    <p className="text-2xl font-bold text-dark-900 mt-1">{value}</p>
  </div>
);

/**
 * Format date helper
 */
const formatDate = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return date.toLocaleDateString();
};

export default SearchHistory;
