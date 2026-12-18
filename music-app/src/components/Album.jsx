import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import CardMedia from '@mui/material/CardMedia';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import { Link } from "react-router";

const Album = (props) => {

    return (
        <Grid
            key={props.id}
            size={{ xs: 12, md: 4 }}
        >
            <Card
                sx={{
                    backgroundColor: 'lightblue',
                    padding: '20px'
                }}
            >
                <CardHeader
                    title={props.title}
                    subheader={props.band}
                    sx={{
                        backgroundColor: 'white',
                        borderRadius: '3px',
                        padding: '20px',
                        textAlign: 'center'
                    }}
                />

                {props.coverUrl && (
                    <CardMedia
                        component="img"
                        height="200"
                        image={props.coverUrl}
                        alt={props.title}
                        sx={{ mt: 2, objectFit: 'cover' }}
                    />
                )}

                <CardContent>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            gap: 1,
                            padding: '10px'
                        }}
                    >
                        <Chip label={props.type} />
                        <Chip label={props.genre} />
                    </Box>

                    <Typography
                        component="p"
                        variant="subtitle2"
                        align="center"
                    >
                        {props.releaseDate ? `Released: ${new Date(props.releaseDate).toLocaleDateString()}` : 'Release date unknown'}
                    </Typography>
                </CardContent>

                <CardActions
                    sx={{
                        justifyContent: 'flex-end',
                        padding: '20px'
                    }}
                >
                    <Button
                        variant="contained"
                        size="small"
                        component={Link}
                        to={`/albums/${props.id}`}
                        sx={{ mr: 1 }}
                    >
                        Details
                    </Button>
                    <Button
                        variant="contained"
                        size="small"
                        color="error"
                        onClick={props.deleteAlbum}
                    >
                        Delete
                    </Button>
                </CardActions>
            </Card>
        </Grid>

    )

}

export default Album;
