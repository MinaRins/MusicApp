import { useParams, Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { getAlbum } from '../api/music-api';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';

const AlbumDetailsPage = () => {
  const { id } = useParams();

  const { data: album, error, isPending, isError } = useQuery({
    queryKey: ['album', id],
    queryFn: () => getAlbum(id),
  });

  if (isPending) {
    return <Typography sx={{ p: 4 }}>Loading...</Typography>;
  }

  if (isError || album.code) {
    return <Typography sx={{ p: 4 }}>Unable to load this album</Typography>;
  }

  return (
    <Container maxWidth="sm" sx={{ my: 4 }}>
      <Typography variant="h4" align="center">{album.title}</Typography>
      <Typography variant="h6" align="center" color="text.secondary">{album.band}</Typography>

      {album.coverUrl && (
        <Box
          component="img"
          src={album.coverUrl}
          alt={album.title}
          sx={{ width: '100%', mt: 2, borderRadius: '3px' }}
        />
      )}

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, my: 2 }}>
        <Chip label={album.type} />
        <Chip label={album.genre} />
      </Box>

      <Typography>
        Released: {album.releaseDate ? new Date(album.releaseDate).toLocaleDateString() : 'Unknown'}
      </Typography>
      <Typography>Label: {album.label || 'Unknown'}</Typography>
      <Typography>Country: {album.country || 'Unknown'}</Typography>

      <Typography variant="h6" sx={{ mt: 3 }}>Tracklist</Typography>
      {album.tracklist && album.tracklist.length > 0 ? (
        <ol>
          {album.tracklist.map((track, index) => (
            <li key={index}>{track}</li>
          ))}
        </ol>
      ) : (
        <Typography>No tracklist added</Typography>
      )}

      <Button variant="contained" component={Link} to="/albums" sx={{ mt: 2 }}>
        Back to Albums
      </Button>
    </Container>
  );
};

export default AlbumDetailsPage;
