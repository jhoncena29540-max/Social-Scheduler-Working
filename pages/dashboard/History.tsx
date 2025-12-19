import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { AIRequest } from '../../types';
import { GlassCard, GlassInput } from '../../components/ui/Glass';
import { Clock, MessageSquare, FileText, Filter, Calendar, X } from 'lucide-react';

interface HistoryProps {
  user: any;
}

const History: React.FC<HistoryProps> = ({ user }) => {
  const [items, setItems] = useState<AIRequest[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filter states
  const [filterCategory, setFilterCategory] = useState<'all' | 'content' | 'coaching'>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      const { data, error } = await supabase
        .from('ai_requests')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (!error && data) {
        setItems(data as AIRequest[]);
      }
      setLoading(false);
    };

    fetchHistory();
  }, [user.id]);

  const filteredItems = items.filter(item => {
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    
    const itemDate = new Date(item.created_at);
    // Create date objects from input strings (YYYY-MM-DD)
    // We set time to start/end of day for inclusive comparison
    const start = dateFrom ? new Date(dateFrom) : null;
    if (start) start.setHours(0, 0, 0, 0);

    const end = dateTo ? new Date(dateTo) : null;
    if (end) end.setHours(23, 59, 59, 999);
    
    const matchesStart = !start || itemDate >= start;
    const matchesEnd = !end || itemDate <= end;
    
    return matchesCategory && matchesStart && matchesEnd;
  });

  const clearFilters = () => {
    setFilterCategory('all');
    setDateFrom('');
    setDateTo('');
  };

  const hasActiveFilters = filterCategory !== 'all' || dateFrom || dateTo;

  if (loading) return <div className="text-white text-center py-20">Loading history...</div>;

  return (
    <div className="space-y-6">
      {/* Filter Section */}
      <GlassCard className="p-4">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          
          <div className="flex flex-wrap gap-2 items-center w-full md:w-auto">
            <div className="flex items-center gap-2 text-gray-400 mr-2">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter:</span>
            </div>
            
            {/* Category Buttons */}
            <div className="flex bg-black/20 p-1 rounded-lg border border-white/5">
              {(['all', 'content', 'coaching'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`
                    px-3 py-1.5 rounded-md text-xs font-medium capitalize transition-all
                    ${filterCategory === cat 
                      ? 'bg-cyan-500/20 text-cyan-400 shadow-sm' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'}
                  `}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 items-center w-full md:w-auto">
            <div className="flex items-center gap-2 text-gray-400">
              <Calendar className="w-4 h-4" />
            </div>
            
            <div className="flex items-center gap-2 flex-1 md:flex-none">
              <GlassInput 
                type="date" 
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="!py-1.5 !px-3 !text-xs w-full md:w-32"
                placeholder="From"
              />
              <span className="text-gray-500">-</span>
              <GlassInput 
                type="date" 
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="!py-1.5 !px-3 !text-xs w-full md:w-32"
                placeholder="To"
              />
            </div>

            {hasActiveFilters && (
              <button 
                onClick={clearFilters}
                className="p-1.5 hover:bg-white/10 rounded-full text-gray-400 hover:text-red-400 transition-colors"
                title="Clear filters"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </GlassCard>

      {/* Results List */}
      <div className="space-y-4">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 opacity-50 flex flex-col items-center">
            <Clock className="w-12 h-12 mb-4 text-gray-600" />
            <p className="text-gray-400">
              {items.length === 0 
                ? "No history found. Start creating!" 
                : "No items match your filters."}
            </p>
            {hasActiveFilters && (
               <button onClick={clearFilters} className="mt-2 text-cyan-400 text-sm hover:underline">
                 Clear filters
               </button>
            )}
          </div>
        ) : (
          filteredItems.map((item) => (
            <GlassCard key={item.id} className="p-6 group hover:bg-white/10 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className={`p-1.5 rounded-lg ${item.category === 'content' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-purple-500/20 text-purple-400'}`}>
                      {item.category === 'content' ? <FileText className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
                  </span>
                  <span className="text-xs font-mono text-gray-500">
                    {new Date(item.created_at).toLocaleDateString()} • {new Date(item.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </span>
                </div>
              </div>
              <h4 className="font-semibold text-white mb-2 line-clamp-1">{item.prompt}</h4>
              <p className="text-sm text-gray-400 line-clamp-2">{item.response}</p>
            </GlassCard>
          ))
        )}
      </div>
    </div>
  );
};

export default History;