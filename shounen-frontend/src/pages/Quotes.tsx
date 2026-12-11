import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchQuotes, Quote } from '../api';
import { formatDate } from '../format';

type Status = 'loading' | 'ready' | 'error';

export default function Quotes() {
  const [searchParams] = useSearchParams();
  const server = searchParams.get('server') ?? undefined;

  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState('');

  const load = async () => {
    setStatus('loading');
    setError('');
    try {
      setQuotes(await fetchQuotes(server));
      setStatus('ready');
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setStatus('error');
    }
  };

  useEffect(() => {
    void load();
  }, [server]);

  if (status === 'loading') return <p className="status">Loading…</p>;
  if (status === 'error') return <p className="status">Error: {error}</p>;

  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>id</th>
          <th>quote</th>
          <th>author</th>
          <th>guildId</th>
          <th>updatedAt</th>
        </tr>
      </thead>
      <tbody>
        {quotes.length === 0 ? (
          <tr>
            <td colSpan={5} className="empty">
              No quotes.
            </td>
          </tr>
        ) : (
          quotes.map((quote) => (
            <tr key={quote.id}>
              <td>{quote.id}</td>
              <td>{quote.quote}</td>
              <td>{quote.author || ''}</td>
              <td>{quote.guildId ?? ''}</td>
              <td>{formatDate(quote.updatedAt)}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
