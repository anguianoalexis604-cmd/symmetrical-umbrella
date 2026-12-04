$(document).ready(function() {
    createGreeting();

// Function to capitalize the first letter of the user's name

function capitalizeFirstLetter(name) {
    if (!name) return "";
    return name.charAt(0).toUpperCase() + name.slice(1);
}

function createGreeting() {
    const nameInput = prompt("Please enter your name:");
    const capitalizedName = capitalizeFirstLetter(nameInput);

    const currentHour = new Date().getHours();
    let greetingMessage = "";

    // Switch statement based on the hour of the day
    switch (true) {
        case (currentHour >= 5 && currentHour < 12):
            greetingMessage = "Good Morning";
            break;
        case (currentHour >= 12 && currentHour < 17):
            greetingMessage = "Good Afternoon";
            break;
        default:
            greetingMessage = "Good Evening";
            break;
    }

    const finalGreeting = `${greetingMessage}, ${capitalizedName}!`;
    document.getElementById('greeting-display').innerText = finalGreeting;
}

    // Image Gallery Functionality
    var $thumbnails = $('#thumbs img');
    var $largeImage = $('#lgPic');
    var $caption = $('#lgTitle');

    // Add a hover effect to each of the smaller images
    $thumbnails.hover(
        function() {
            // Mouse enter: add thin dark blue border and box shadow
            $(this).css ({
                'border': '2px solid darkblue',
                'box-shadow': '0px 4px 8px rgba(0, 0, 0, 0.5)'
            });
        },
        function() {
            // Mouse leave: remove border and box shadow
            $(this).css({
                'border': 'none',
                'box-shadow':'none'
            });
        }
    );

    // Mouseover event to change heading colors
    $('h1').mouseover(function() {
        $(this).css('color', 'teal');
    });

    // Mouseout event to change heading colors back to the original
    $('h1').mouseout(function() {
        $(this).css('color', ''); // An empty string removes the inline style and reverts to original CSS
    });

    $("#myStory").hover (
          // Onmouseover
          function() {
            var $this = $(this);
            // Fade out the element at a normal speed using linear easing
            $this.fadeOut("normal", "linear", function() {
              // Once the text is faded out, it changes the text
              // and fade it in slowly using the swing easing
              $this.text("...And Some Sad Truths.").fadeIn("slow", "swing");
            });
          },
          // Onmouseout
          function() {
            var $this = $(this);
            // Fade out the element at fast speed using swing
            $this.fadeOut("fast", "swing", function() {
              // Once it is faded out, change the text back to "The Power of Flowers"
              // and fade in slowly using linear easing
              $this.text("My Story").fadeIn("slow", "linear");
            });
          }
        );

    // Add a click event to each of the smaller images
    $thumbnails.click(function() {
        // Get the src and alt attributes from the clicked thumbnail
        var newSrc = $(this).attr('src');
        var newAlt = $(this).attr('alt');

        // Replace the src of the larger image and update the text below it
        $largeImage.attr('src', newSrc);
        $caption.text(newAlt);
    });

    // Add a click event to the larger image to open it in a new window
    $largeImage.click(function() {
        var currentSrc = $(this).attr('src');
        window.open(currentSrc, '_blank');
    });
});