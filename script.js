const imageInput = document.getElementById('imageInput');

imageInput.addEventListener('change', () => {
    // verifica si se seleccionó una imagen
    if (imageInput.files.length == 1) {
        console.log('Se subio una imagen');
        const image = imageInput.files[0];
        console.log(image);
        updatePreview(image);
    } else {
        console.log('Se canceló la selección de imagen');
        removePreview();
    }
});

imageInput.addEventListener('cancel', () => {
    console.log('Se canceló la selección de imagen');
    removePreview();
});

const createPreview = (file) => {
    const textElement = document.createElement('h2');
    textElement.id = 'previewText';
    textElement.textContent = 'Vista previa:';

    const imgElement = document.createElement('img');
    imgElement.id = 'preview';
    imgElement.src = URL.createObjectURL(file);

    document.body.appendChild(textElement);
    document.body.appendChild(imgElement);
}

const updatePreview = (file) => {
    const imgElement = document.getElementById('preview');
    //verifica si el elemento de la imagen ya existe
    if (imgElement) {
        console.log('Se actualiza la imagen');
        imgElement.src = URL.createObjectURL(file);
    } else {
        createPreview(file);
    }
}

const removePreview = () => {
    const textElement = document.getElementById('previewText');
    const imgElement = document.getElementById('preview');
    // Remueve el elemento de texto si existe
    if (textElement) {
        document.body.removeChild(textElement);
    }
    // Remueve el elemento de la imagen si existe
    if (imgElement) {
        document.body.removeChild(imgElement);
    }
};