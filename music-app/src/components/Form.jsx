import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';

const types = ["Full-length", "EP", "Single", "Demo", "Split", "Live", "Compilation"];
const genres = ["Black Metal", "Death Metal", "Doom Metal", "Thrash Metal", "Heavy Metal", "Power Metal", "Progressive Metal", "Post-Metal", "Hardcore", "Shoegaze", "Other"];

const AddAlbumForm = (props) => {

    return (
        <Box
            component="form"
            sx={{
                '& .MuiOutlinedInput-root': { m: 1, width: '30ch' },
            }}
            onSubmit={props.submit}
        >
            <div>
                <TextField
                    required
                    id="outlined-required"
                    name="title"
                    label="Album Title"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    name="band"
                    label="Band"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    required
                    select
                    name="type"
                    label="Type"
                    defaultValue={"Full-length"}
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                >
                    {types.map((type) => (
                        <MenuItem key={type} value={type}> {type} </MenuItem>
                    ))}
                </TextField>
            </div>

            <div>
                <TextField
                    required
                    select
                    name="genre"
                    label="Genre"
                    defaultValue={"Other"}
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                >
                    {genres.map((genre) => (
                        <MenuItem key={genre} value={genre}> {genre} </MenuItem>
                    ))}
                </TextField>
            </div>

            <div>
                <TextField
                    name="releaseDate"
                    label="Release Date"
                    slotProps={{ inputLabel: { shrink: true } }}
                    type="date"
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    name="label"
                    label="Label"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    name="country"
                    label="Country"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    name="coverUrl"
                    label="Cover Image URL"
                    slotProps={{ inputLabel: { shrink: true } }}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <TextField
                    name="tracklist"
                    id="outlined-multiline-static"
                    label="Tracklist (one track per line)"
                    slotProps={{ inputLabel: { shrink: true } }}
                    multiline
                    rows={4}
                    onChange={(event) => props.change(event)}
                />
            </div>

            <div>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    sx={{
                        m: 1,
                        p: 1,
                        width: '95%'
                    }}
                >
                    Add Album
                </Button>
            </div>
        </Box>

    )
};

export default AddAlbumForm;
