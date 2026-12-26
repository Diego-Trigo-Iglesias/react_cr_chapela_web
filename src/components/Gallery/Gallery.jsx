import React, { useState, useEffect, useRef } from "react";
import { storage } from '../../firebaseConfig';
import { getDownloadURL, ref } from 'firebase/storage';
import imageList from '../Data/ImageList.json';
import './Gallery.css';

const PAGE_SIZE = 5;

const Gallery = () => {
  // Página que se está pidiendo; un objeto nuevo permite reintentar la misma tras un error.
  const [request, setRequest] = useState({ league: 'femenina', offset: 0 });
  const [imageUrls, setImageUrls] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const dialogRef = useRef(null);

  const { league } = request;
  const hasMore = imageUrls.length < imageList[league].length;

  useEffect(() => {
    if (!storage) {
      console.error('Galería sin configurar: faltan las variables REACT_APP_FIREBASE_* en el build.');
      setError("La galería no está disponible en este momento.");
      setIsLoading(false);
      return;
    }

    // Si cambia la liga o se desmonta el componente, se descarta esta respuesta.
    let cancelled = false;
    const { league, offset } = request;
    const loadPage = async () => {
      setIsLoading(true);
      setError('');
      try {
        const names = imageList[league].slice(offset, offset + PAGE_SIZE);
        const urls = await Promise.all(
          names.map((name) => getDownloadURL(ref(storage, `/${league}/${name}`)))
        );
        if (!cancelled) setImageUrls((prev) => [...prev.slice(0, offset), ...urls]);
      } catch (err) {
        if (cancelled) return;
        console.error(err);
        setError("Error al cargar las imágenes.");
      }
      if (!cancelled) setIsLoading(false);
    };
    loadPage();

    return () => {
      cancelled = true;
    };
  }, [request]);

  // showModal() se encarga de Escape, de atrapar el foco y de devolverlo a la miniatura.
  useEffect(() => {
    if (selectedImage) dialogRef.current.showModal();
  }, [selectedImage]);

  const handleFilterChange = (event) => {
    setImageUrls([]);
    setRequest({ league: event.target.value, offset: 0 });
  };

  const loadMore = () => setRequest({ league, offset: imageUrls.length });

  return (
    <div>
      <h1>Galería</h1>
      {error && <p className="gallery-error" role="alert">{error}</p>}

      <div className="filter">
        <label htmlFor="league">Selecciona una liga: </label>
        <select id="league" value={league} onChange={handleFilterChange}>
          <option value="femenina">Femenina</option>
          <option value="ligab">Liga B</option>
          <option value="ligaa">Liga A</option>
        </select>
      </div>

      <div className="gallery">
        {imageUrls.map((url, index) => (
          <button
            key={url}
            type="button"
            className="thumbnail"
            onClick={() => setSelectedImage({ url, alt: `Imagen ${index + 1}` })}
          >
            <img src={url} alt={`Imagen ${index + 1}`} loading="lazy" />
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="loading-container">
          <img src="/loading.gif" alt="Cargando..." className="loading-gif" />
        </div>
      )}

      {storage && !isLoading && hasMore && (
        <div className="load-more">
          <button type="button" onClick={loadMore}>{error ? 'Reintentar' : 'Ver más'}</button>
        </div>
      )}

      {selectedImage && (
        <dialog
          ref={dialogRef}
          className="modal"
          aria-label={selectedImage.alt}
          onClick={() => dialogRef.current.close()}
          onClose={() => setSelectedImage(null)}
        >
          <img src={selectedImage.url} alt={selectedImage.alt} className="large-image" />
          <button type="button" className="modal-close" aria-label="Cerrar imagen">×</button>
        </dialog>
      )}
    </div>
  );
};

export default Gallery;
