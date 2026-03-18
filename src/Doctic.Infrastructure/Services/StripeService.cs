using System.Collections.Generic;
using Stripe;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Doctic.Infrastructure.Services;

public interface IStripeService
{
    Task<string> CreateCheckoutSessionAsync(string customerEmail, string planId, string successUrl, string cancelUrl);
    Task HandleWebhookAsync(string json, string stripeSignature);
}

public class StripeService : IStripeService
{
    private readonly string _apiKey = "sk_test_..._your_secret_key"; // À mettre en configuration

    public StripeService()
    {
        StripeConfiguration.ApiKey = _apiKey;
    }

    public async Task<string> CreateCheckoutSessionAsync(string customerEmail, string planId, string successUrl, string cancelUrl)
    {
        var options = new Stripe.Checkout.SessionCreateOptions
        {
            CustomerEmail = customerEmail,
            PaymentMethodTypes = new List<string> { "card" },
            LineItems = new List<Stripe.Checkout.SessionLineItemOptions>
            {
                new Stripe.Checkout.SessionLineItemOptions
                {
                    Price = planId,
                    Quantity = 1,
                },
            },
            Mode = "subscription",
            SuccessUrl = successUrl,
            CancelUrl = cancelUrl,
        };

        var service = new Stripe.Checkout.SessionService();
        var session = await service.CreateAsync(options);
        return session.Url;
    }

    public async Task HandleWebhookAsync(string json, string stripeSignature)
    {
        // Logique de vérification du Webhook et mise à jour de l'abonnement
        await Task.CompletedTask;
    }
}
