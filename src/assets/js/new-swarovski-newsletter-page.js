$(document).ready(function () {
  $(".news-page--form").submit(async function (event) {
    event.preventDefault();
    const email = $("#email").val();
    const terms = $("#terms").prop("checked");
    const messageContainer = $(".news-page--message");

    if (email.length > 1 && terms) {
      const postEmail = {
        email,
        terms,
      };
      const postOptions = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/vnd.vtex.ds.v10+json",
        },
        body: JSON.stringify(postEmail),
      };

      try {
        const checkEmail = await fetch(
          `/api/dataentities/CS/search?_fields=email&_where=email=${email}`
        );
        const emailResponse = await checkEmail.json();
        if (emailResponse.length >= 1) {
          return messageContainer.html("Email já cadastrado.");
        }
        await fetch(`/api/dataentities/CS/documents`, postOptions);
        return messageContainer.html("Email cadastrado com sucesso.");
      } catch (error) {
        messageContainer.html("Erro ao cadastrar, tente mais tarde.");
      }
    } else {
      messageContainer.html(
        "Por favor, preencha um email válido e aceite os termos."
      );
    }
  });
});
