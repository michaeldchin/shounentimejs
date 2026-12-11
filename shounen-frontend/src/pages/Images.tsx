import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchImages, imageSrc, Image } from '../api';
import { formatDate } from '../format';

type Status = 'loading' | 'ready' | 'error';

export default function Images() {
  const [searchParams] = useSearchParams();
  const server = searchParams.get('server') ?? undefined;

  const [images, setImages] = useState<Image[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState('');

  const load = async () => {
    setStatus('loading');
    setError('');
    try {
      setImages(await fetchImages(server));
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
          <th>image</th>
          <th>tag</th>
          <th>guildId</th>
          <th>updatedAt</th>
        </tr>
      </thead>
      <tbody>
        {images.length === 0 ? (
          <tr>
            <td colSpan={5} className="empty">
              No images.
            </td>
          </tr>
        ) : (
          images.map((image) => (
            <tr key={image.id}>
              <td>{image.id}</td>
              <td>
                <a href={imageSrc(image)} target="_blank" rel="noreferrer">
                  <img
                    className="thumbnail"
                    src={imageSrc(image)}
                    alt={image.tag || `Image #${image.id}`}
                    loading="lazy"
                  />
                </a>
              </td>
              <td>{image.tag || ''}</td>
              <td>{image.guildId ?? ''}</td>
              <td>{formatDate(image.updatedAt)}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
