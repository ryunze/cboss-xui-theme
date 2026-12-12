const GIF_URL = "https://cdn.dribbble.com/userupload/26529850/file/original-9f78288639ba867e87c7a90805012ca7.gif";

const imgGif = document.createElement('img');

imgGif.src = GIF_URL;
imgGif.id = 'mygif';

document.querySelectorAll('#pane-Case .case-center .el-card__body')[1].prepend(imgGif);
