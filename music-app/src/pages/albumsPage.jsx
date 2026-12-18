import Album from '../components/Album';
import AddAlbumForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getAlbums, addAlbum, deleteAlbum } from "../api/music-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function AlbumsPage() {

  const [albumState, setAlbumState] = useState({ albums: [] });

  useEffect(() => {
    getAlbums().then(albums => {
      setAlbumState({ albums: albums });
    });
  }, []);

  const [formState, setFormState] = useState({
    title: "",
    band: "",
    type: "Full-length",
    genre: "Other",
    releaseDate: "",
    label: "",
    country: "",
    coverUrl: "",
    tracklist: ""
  });

  const deleteHandler = (albumIndex) => {
    const albums = [...albumState.albums];
    const id = albums[albumIndex]._id;
    albums.splice(albumIndex, 1);
    deleteAlbum(id);
    setAlbumState({ albums });
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "title":
        form.title = event.target.value;
        break;
      case "band":
        form.band = event.target.value;
        break;
      case "type":
        form.type = event.target.value;
        break;
      case "genre":
        form.genre = event.target.value;
        break;
      case "releaseDate":
        form.releaseDate = event.target.value;
        break;
      case "label":
        form.label = event.target.value;
        break;
      case "country":
        form.country = event.target.value;
        break;
      case "coverUrl":
        form.coverUrl = event.target.value;
        break;
      case "tracklist":
        form.tracklist = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const albums = albumState.albums ? [...albumState.albums] : [];
    const form = { ...formState };
    // the tracklist box has one track per line, the API wants an array
    form.tracklist = form.tracklist.split("\n").filter(track => track.trim() !== "");
    const newAlbum = await addAlbum(form);
    albums.push(newAlbum);
    setAlbumState({ albums });
  }

  return (
    <>
      {/* Album Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {albumState.albums.map((album, index) => (
            <Album
              title={album.title}
              band={album.band}
              type={album.type}
              genre={album.genre}
              releaseDate={album.releaseDate}
              coverUrl={album.coverUrl}
              id={album._id}
              key={album._id}
              deleteAlbum={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>
      {/* End Album Card Grid */}

      {/* Footer - Add Album Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddAlbumForm
            submit={formSubmitHandler}
            change={formChangeHandler}
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default AlbumsPage;
